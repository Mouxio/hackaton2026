import type { IconName } from '../../shared/Icon';

export const tips: {
  id: string;
  icon: IconName;
  category: string;
  title: string;
  description: string;
}[] = [
  {
    id: 'winter',
    icon: 'cloud-snow',
    category: 'Conduite hivernale',
    title: 'Chaussées glissantes',
    description:
      'Réduisez votre vitesse, augmentez vos distances de sécurité et anticipez les freinages.',
  },
  {
    id: 'safety',
    icon: 'shield-alert',
    category: 'Sécurité des conducteurs',
    title: 'Prévenir les agressions',
    description:
      'Maintenez une distance de sécurité et prévenez le poste de contrôle selon la procédure de votre réseau.',
  },
  {
    id: 'fatigue',
    icon: 'moon',
    category: 'Santé au travail',
    title: 'Fatigue et vigilance',
    description:
      'Repérez les signes de fatigue et signalez-les à l’exploitation. Faites une pause dans un lieu sûr.',
  },
];

// Contenus de démonstration, à valider avec les services compétents.
export const healthReminders: { title: string; description: string; icon: IconName }[] = [
  {
    title: 'Avant la prise de service',
    description: 'Prenez un moment pour mobiliser doucement les épaules et régler votre siège.',
    icon: 'shield-check',
  },
  {
    title: 'Hydratation et pauses',
    description:
      'Gardez de l’eau à portée et profitez de vos pauses pour boire et changer de posture.',
    icon: 'droplet',
  },
  {
    title: 'Fatigue et récupération',
    description:
      'Prenez vos temps de repos et signalez un inconfort récurrent au service compétent.',
    icon: 'moon',
  },
];
