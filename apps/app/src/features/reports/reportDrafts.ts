import type { PrivacyMode } from '../../shared/privacy';
import { fieldLimits } from './reportConfig';
import type { DraftKey, ReportDraft, ReportPair } from './reportTypes';

export type Drafts = Partial<Record<DraftKey, ReportDraft>>;
export type DraftChanges = Partial<
  Pick<ReportDraft, 'title' | 'context' | 'description' | 'severity' | 'danger'>
>;
export type DraftAction =
  | { kind: 'confirmPrivacy'; pair: ReportPair; privacy: PrivacyMode }
  | { kind: 'change'; key: DraftKey; changes: DraftChanges }
  | { kind: 'complete'; key: DraftKey };

export const draftKey = (pair: ReportPair): DraftKey => `${pair.nature}:${pair.category}`;
export const isValidPair = ({ nature, category }: ReportPair) =>
  category !== 'idea' || nature === 'daily';
export const includesDanger = ({ nature, category }: ReportPair) =>
  nature !== 'daily' || category === 'safety';
export const includesSeverity = ({ category }: ReportPair) => category !== 'idea';

export function reportKind(pair: ReportPair) {
  if (pair.nature !== 'daily') return pair.nature;
  if (pair.category === 'idea') return 'suggestion';
  if (pair.category === 'safety') return 'risk';
  return 'incident';
}

export function reduceDrafts(previous: Drafts, action: DraftAction): Drafts {
  if (action.kind === 'confirmPrivacy') {
    const { pair, privacy } = action;
    if (!isValidPair(pair)) return previous;
    const key = draftKey(pair);
    const draft = previous[key] ?? {
      ...pair,
      title: '',
      description: '',
      context: '',
      severity: includesSeverity(pair) ? 'moderate' : undefined,
      danger: includesDanger(pair) ? 'unknown' : undefined,
    };
    return { ...previous, [key]: { ...draft, privacy } };
  }
  if (action.kind === 'change') {
    const draft = previous[action.key];
    return draft ? { ...previous, [action.key]: { ...draft, ...action.changes } } : previous;
  }
  const next = { ...previous };
  delete next[action.key];
  return next;
}

export function validateDraft(draft: ReportDraft) {
  const result = {
    ...draft,
    title: draft.title.trim(),
    description: draft.description.trim(),
    context: draft.context.trim(),
    severity: includesSeverity(draft) ? draft.severity : undefined,
    danger: includesDanger(draft) ? draft.danger : undefined,
  };
  if (!isValidPair(result))
    return { error: 'Cette catégorie ne correspond pas à la nature sélectionnée.' } as const;
  if (!result.title) return { error: 'Renseignez un titre.' } as const;
  if (!result.description) return { error: 'Renseignez une description.' } as const;
  if (
    result.title.length > fieldLimits.title ||
    result.description.length > fieldLimits.description ||
    result.context.length > fieldLimits.context
  ) {
    return { error: 'Un champ dépasse la longueur autorisée.' } as const;
  }
  return { draft: result } as const;
}
