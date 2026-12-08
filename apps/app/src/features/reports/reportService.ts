import { validateDraft } from './reportDrafts';
import type { Report, ReportDraft, ReportSource } from './reportTypes';

export type SubmitResult =
  { kind: 'success'; report: Report } | { kind: 'error'; message: string } | { kind: 'busy' };

export function createReportSubmitter() {
  let pending = false;
  return async (source: ReportSource, input: ReportDraft): Promise<SubmitResult> => {
    if (pending) return { kind: 'busy' };
    if (
      source.status !== 'ready' ||
      !source.capabilities.available ||
      !source.capabilities.privacyModes.includes(input.privacy)
    ) {
      return { kind: 'error', message: 'Ce mode de signalement est indisponible.' };
    }
    const validation = validateDraft(input);
    if (!validation.draft) return { kind: 'error', message: validation.error };
    pending = true;
    try {
      return { kind: 'success', report: await source.submit(validation.draft) };
    } catch {
      return {
        kind: 'error',
        message: 'Impossible d’enregistrer la remontée. Votre brouillon est conservé.',
      };
    } finally {
      pending = false;
    }
  };
}
