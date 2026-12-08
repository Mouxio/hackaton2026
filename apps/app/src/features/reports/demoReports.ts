import { categories } from './reportConfig';
import { validateDraft } from './reportDrafts';
import type { Report, ReportDraft } from './reportTypes';

// Une référence d’affichage de session, sans rôle d’autorisation.
export function createDemoSubmit(onReport: (report: Report) => void) {
  let nextReportId = 1;
  return async (input: ReportDraft) => {
    const validation = validateDraft(input);
    if (!validation.draft) throw new Error(validation.error);
    const { privacy, ...fields } = validation.draft;
    const date = new Date().toISOString();
    const report: Report = {
      ...fields,
      id: `DEMO-${String(nextReportId++).padStart(4, '0')}`,
      requestedPrivacy: privacy,
      simulated: true,
      service: categories[fields.category].service,
      status: 'received',
      date,
      timeline: [
        { title: 'Remontée enregistrée', date, description: 'Ajout local dans la démonstration.' },
      ],
    };
    onReport(report);
    return report;
  };
}

const formatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Europe/Paris',
});

export function formatDate(date: string) {
  const value = new Date(date);
  return Number.isNaN(value.getTime()) ? '' : formatter.format(value);
}
