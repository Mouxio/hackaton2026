import { describe, expect, it, vi } from 'vitest';
import { initialReports } from './data';
import { createDemoSubmit } from './demoReports';
import {
  draftKey,
  includesDanger,
  includesSeverity,
  isValidPair,
  reduceDrafts,
  reportKind,
  validateDraft,
} from './reportDrafts';
import { createReportSubmitter } from './reportService';
import type { Report, ReportDraft, ReportPair, ReportSource } from './reportTypes';

const accident: ReportPair = { nature: 'accident', category: 'vehicle' };
const nearMiss: ReportPair = { nature: 'near-miss', category: 'vehicle' };
const draft: ReportDraft = {
  ...accident,
  privacy: 'identified',
  title: ' Exemple ',
  description: ' Description fictive ',
  context: ' Véhicule fictif ',
  severity: 'moderate',
  danger: 'unknown',
};

function withSubmit(submit: ReportSource['submit']): ReportSource {
  return {
    reports: [],
    simulated: true,
    status: 'ready',
    capabilities: {
      available: true,
      privacyModes: ['anonymous', 'identified'],
      anonymousTracking: true,
    },
    get: () => undefined,
    submit,
    refresh: async () => {},
  };
}

describe('configuration des remontées', () => {
  it('conserve la même catégorie pour un accident et un presque-accident', () => {
    expect(draftKey(accident)).toBe('accident:vehicle');
    expect(draftKey(nearMiss)).toBe('near-miss:vehicle');
    expect(reportKind(accident)).toBe('accident');
    expect(reportKind(nearMiss)).toBe('near-miss');
  });

  it('réserve la suggestion aux autres événements', () => {
    expect(isValidPair({ nature: 'accident', category: 'idea' })).toBe(false);
    expect(isValidPair({ nature: 'near-miss', category: 'idea' })).toBe(false);
    expect(reportKind({ nature: 'daily', category: 'idea' })).toBe('suggestion');
    expect(reportKind({ nature: 'daily', category: 'safety' })).toBe('risk');
    expect(reportKind({ nature: 'daily', category: 'work' })).toBe('incident');
  });

  it('conditionne le danger et la gravité et élimine les champs inapplicables à la soumission', () => {
    const idea = { nature: 'daily', category: 'idea' } as const;
    expect(includesDanger(accident)).toBe(true);
    expect(includesDanger(nearMiss)).toBe(true);
    expect(includesDanger({ nature: 'daily', category: 'safety' })).toBe(true);
    expect(includesDanger({ nature: 'daily', category: 'work' })).toBe(false);
    expect(includesSeverity(idea)).toBe(false);
    expect(validateDraft({ ...draft, ...idea }).draft).toMatchObject({
      danger: undefined,
      severity: undefined,
    });
  });

  it('refuse les champs blancs et les longueurs excessives puis nettoie les valeurs valides', () => {
    expect(validateDraft({ ...draft, title: '  ' }).error).toMatch(/titre/i);
    expect(validateDraft({ ...draft, description: '  ' }).error).toMatch(/description/i);
    for (const [field, length] of [
      ['title', 101],
      ['description', 1001],
      ['context', 121],
    ] as const) {
      expect(validateDraft({ ...draft, [field]: 'x'.repeat(length) }).error).toMatch(/longueur/i);
    }
    expect(validateDraft(draft).draft).toMatchObject({
      title: 'Exemple',
      description: 'Description fictive',
      context: 'Véhicule fictif',
    });
  });
});

describe('brouillons de session', () => {
  it('crée le brouillon uniquement après confirmation et refuse un couple incompatible', () => {
    const empty = {};
    expect(
      reduceDrafts(empty, {
        kind: 'change',
        key: draftKey(accident),
        changes: { title: 'inaccessible' },
      }),
    ).toBe(empty);
    expect(
      reduceDrafts(empty, {
        kind: 'confirmPrivacy',
        pair: { ...accident, category: 'idea' },
        privacy: 'anonymous',
      }),
    ).toBe(empty);
    expect(
      reduceDrafts(empty, { kind: 'confirmPrivacy', pair: accident, privacy: 'anonymous' })[
        draftKey(accident)
      ]?.privacy,
    ).toBe('anonymous');
  });

  it('isole les couples et conserve tous les champs quand la confidentialité change', () => {
    const a = reduceDrafts({}, { kind: 'confirmPrivacy', pair: accident, privacy: 'anonymous' });
    const filled = reduceDrafts(a, {
      kind: 'change',
      key: draftKey(accident),
      changes: {
        title: 'Exemple',
        description: 'Texte fictif',
        context: 'Dépôt',
        danger: 'yes',
        severity: 'high',
      },
    });
    const independent = reduceDrafts(filled, {
      kind: 'confirmPrivacy',
      pair: nearMiss,
      privacy: 'anonymous',
    });
    const edited = reduceDrafts(independent, {
      kind: 'confirmPrivacy',
      pair: accident,
      privacy: 'identified',
    });
    expect(edited[draftKey(accident)]).toEqual({
      ...filled[draftKey(accident)],
      privacy: 'identified',
    });
    expect(edited[draftKey(nearMiss)]?.title).toBe('');
    expect(reduceDrafts(edited, { kind: 'complete', key: draftKey(accident) })).toEqual({
      [draftKey(nearMiss)]: edited[draftKey(nearMiss)],
    });
  });
});

describe('fournisseur asynchrone', () => {
  it('crée une référence stable et sépare mode simulé et confirmation effective', async () => {
    const onReport = vi.fn();
    const add = createDemoSubmit(onReport);
    const first = await add(draft);
    const next = await add({ ...draft, privacy: 'anonymous' });
    expect(first).toMatchObject({
      id: 'DEMO-0001',
      requestedPrivacy: 'identified',
      simulated: true,
      service: 'Maintenance',
      title: 'Exemple',
    });
    expect(first.confirmedPrivacy).toBeUndefined();
    expect(next.id).toBe('DEMO-0002');
    expect(onReport).toHaveBeenNthCalledWith(1, first);
    expect(onReport).toHaveBeenNthCalledWith(2, next);
    expect(
      initialReports.every(
        (report) => report.nature === undefined && report.requestedPrivacy === undefined,
      ),
    ).toBe(true);
  });

  it('attend la réussite, bloque un deuxième appel et permet de réessayer après erreur', async () => {
    const report = await createDemoSubmit(() => {})(draft);
    let resolve!: (value: Report) => void;
    const source = withSubmit(
      vi.fn(
        () =>
          new Promise<Report>((done) => {
            resolve = done;
          }),
      ),
    );
    const submit = createReportSubmitter();
    const first = submit(source, draft);
    expect(await submit(source, draft)).toEqual({ kind: 'busy' });
    resolve(report);
    expect(await first).toEqual({ kind: 'success', report });
    expect(source.submit).toHaveBeenCalledTimes(1);

    const fail = withSubmit(async () => {
      throw new Error('Détail interne');
    });
    expect(await submit(fail, draft)).toEqual({
      kind: 'error',
      message: expect.stringContaining('brouillon est conservé'),
    });
    expect(
      await submit(
        withSubmit(async () => report),
        draft,
      ),
    ).toEqual({ kind: 'success', report });
  });

  it('bloque un mode non proposé par le fournisseur', async () => {
    const source = withSubmit(vi.fn());
    source.capabilities.privacyModes = ['anonymous'];
    expect((await createReportSubmitter()(source, draft)).kind).toBe('error');
    expect(source.submit).not.toHaveBeenCalled();
  });
});
