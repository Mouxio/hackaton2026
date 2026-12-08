import { depotTip, healthReminders, tips } from '../prevention/data';
import type { PreventionItem, PreventionSource } from './homeTypes';

const reminders = healthReminders[1];

const homePrevention: readonly PreventionItem[] = [
  depotTip,
  { ...tips[0], summary: 'Anticipez les freinages et augmentez vos distances.' },
  {
    ...reminders,
    id: 'hydration',
    category: 'Santé au travail',
    summary: 'Pensez à boire et à changer de posture pendant vos pauses.',
  },
];

export function useHomePrevention(): PreventionSource {
  return { status: 'ready', items: homePrevention };
}
