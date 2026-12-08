import bus from '../../../assets/home/bus.jpg';
import workshop from '../../../assets/home/workshop.jpg';
import breakRoom from '../../../assets/home/break-room.jpg';
import type { Publication } from './types';

export const illustrationOptions = [
  { id: 'bus', label: 'Bus en circulation', source: bus },
  { id: 'workshop', label: 'Atelier du dépôt', source: workshop },
  { id: 'break-room', label: 'Salle de repos', source: breakRoom },
] as const;

const [busPhoto, workshopPhoto, breakRoomPhoto] = illustrationOptions;
const author = 'Équipe Transdev';

// Publications fictives. Les illustrations générées servent au catalogue de démonstration.
export const initialPublications: readonly Publication[] = [
  {
    id: 'holiday-timetables',
    category: 'Sur le réseau',
    title: 'Les horaires des fêtes',
    content:
      'Pendant les fêtes, pensez à vérifier vos horaires auprès des canaux officiels du réseau avant votre départ.',
    date: '2026-12-08',
    author,
    votes: 0,
    image: { presetId: busPhoto.id, source: busPhoto.source },
  },
  {
    id: 'depot-workshop',
    category: 'Vie des équipes',
    title: 'Dans les coulisses du dépôt',
    content:
      'Découvrez le rôle de l’équipe de maintenance dans la préparation quotidienne des véhicules.',
    date: '2026-12-08',
    author,
    votes: 0,
    image: { presetId: workshopPhoto.id, source: workshopPhoto.source },
  },
  {
    id: 'depot-health',
    category: 'Prévention',
    title: 'Une permanence santé au dépôt',
    content:
      'Cet exemple présente une permanence de santé au travail. Aucun créneau ni rendez-vous n’est annoncé.',
    date: '2026-12-08',
    author,
    votes: 0,
    image: { presetId: breakRoomPhoto.id, source: breakRoomPhoto.source },
  },
  {
    id: 'winter',
    category: 'Prévention',
    title: 'Vigilance hivernale',
    content: 'Retrouvez les points de vigilance liés aux chaussées glissantes.',
    date: '2026-12-08',
    author,
    votes: 4,
  },
  {
    id: 'breaks',
    category: 'Santé au travail',
    title: 'Prendre le temps de régler son poste',
    content: 'Un réglage adapté avant le départ aide à garder une posture confortable.',
    date: '2026-12-07',
    author,
    votes: 8,
  },
];
