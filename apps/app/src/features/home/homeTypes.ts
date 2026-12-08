import type { tips } from '../prevention/data';

export type PreventionItem = (typeof tips)[number] & { summary?: string };

export type PreventionSource = {
  status: 'loading' | 'ready' | 'error';
  items: readonly PreventionItem[];
};
