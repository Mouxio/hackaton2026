export type Category = {
  id: 'safety' | 'vehicle' | 'infrastructure' | 'work' | 'idea';
  label: string;
  service: string;
};
export type ReportStatus = 'received' | 'progress' | 'resolved';
export type TimelineEntry = { title: string; date: string; description?: string };
export type Report = {
  id: string;
  category: Category['id'];
  title: string;
  description: string;
  status: ReportStatus;
  service: string;
  timeline: TimelineEntry[];
};

export const categories: Category[] = [
  { id: 'safety', label: 'Risque de sécurité', service: 'Prévention & sécurité' },
  { id: 'vehicle', label: 'Matériel et véhicule', service: 'Maintenance' },
  { id: 'infrastructure', label: 'Infrastructure', service: 'Service technique' },
  { id: 'work', label: 'Organisation du travail', service: 'Exploitation' },
  { id: 'idea', label: 'Suggestion d’amélioration', service: 'Exploitation' },
];

export const statuses = {
  received: 'Reçu',
  progress: 'En cours',
  resolved: 'Résolu',
};

export const initialReports: Report[] = [
  {
    id: 'TD-019',
    category: 'infrastructure',
    title: 'Éclairage du dépôt',
    description: 'Intervention terminée',
    status: 'resolved',
    service: 'Service technique',
    timeline: [
      { title: 'Signalement transmis', date: '2026-12-02' },
      { title: 'Service technique informé', date: '2026-12-03' },
      { title: 'Intervention planifiée', date: '2026-12-04' },
      { title: 'Éclairage réparé', date: '2026-12-07' },
    ],
  },
  {
    id: 'TD-024',
    category: 'infrastructure',
    title: 'Visibilité à l’arrêt République',
    description: 'Service exploitation saisi.',
    status: 'progress',
    service: 'Exploitation',
    timeline: [
      { title: 'Signalement reçu', date: '2026-12-07' },
      {
        title: 'Diagnostic en cours',
        date: '2026-12-08',
        description: 'L’exploitation examine la visibilité à l’approche de l’arrêt.',
      },
    ],
  },
];

export const notifications = [{ id: 'TD-019', message: 'L’éclairage du dépôt a été réparé.' }];
