import type { Category, Report } from './data';

export type ReportFields = { category: Category; title: string; description: string };

let nextReportId = 1;

// Simulation en mémoire. Le futur adaptateur appellera serviceClient après validation du contrat.
export function createDemoReport({ category, title, description }: ReportFields): Report {
  return {
    id: 'demo-' + nextReportId++,
    category: category.id,
    title,
    description,
    service: category.service,
    status: 'received',
    timeline: [
      {
        title: 'Signalement enregistré',
        date: new Date().toISOString(),
        description: 'Ajout local dans la démonstration.',
      },
    ],
  };
}

const formatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

export function formatDate(date: string) {
  return formatter.format(new Date(date));
}
