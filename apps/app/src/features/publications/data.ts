export type Publication = {
  id: string;
  title: string;
  summary: string;
  date: string;
  votes: number;
};

// Fil collectif de démonstration, alimenté exclusivement par ces exemples éditoriaux.
export const publications: Publication[] = [
  {
    id: 'winter',
    title: 'Vigilance hivernale',
    summary: 'Retrouvez les points de vigilance liés aux chaussées glissantes.',
    date: '2026-12-08',
    votes: 4,
  },
  {
    id: 'breaks',
    title: 'Prendre le temps de régler son poste',
    summary: 'Un réglage adapté avant le départ aide à garder une posture confortable.',
    date: '2026-12-07',
    votes: 8,
  },
];
