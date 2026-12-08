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

export const depotTip = {
  id: 'depot',
  category: 'Sécurité au dépôt',
  title: 'Vigilance au dépôt',
  icon: 'shield-check',
  description: 'Gardons les voies de circulation dégagées.',
} as const;

export type PreventionResource = {
  id: string;
  title: string;
  icon: IconName;
  details: readonly { title: string; description: string }[];
};

export type ResourceGroup = {
  title: string;
  resources: readonly PreventionResource[];
};

// Les compléments de prévention doivent être validés par les personnes compétentes.
export const resourceGroups: readonly ResourceGroup[] = [
  {
    title: 'Santé et bien-être',
    resources: [
      {
        id: 'fatigue',
        title: 'Fatigue et sommeil',
        icon: 'moon',
        details: [tips[2], healthReminders[2]],
      },
      {
        id: 'stress',
        title: 'Stress et santé mentale',
        icon: 'brain',
        details: [
          {
            title: 'En parler',
            description:
              'Si une situation au travail vous pèse, rapprochez-vous du service de santé au travail ou d’une personne de confiance.',
          },
        ],
      },
      {
        id: 'postures',
        title: 'Postures et gestes',
        icon: 'stretch',
        details: [healthReminders[0], healthReminders[1]],
      },
    ],
  },
  {
    title: 'Sécurité au travail',
    resources: [
      {
        id: 'aggression',
        title: 'Prévention des agressions',
        icon: 'shield-alert',
        details: [tips[1]],
      },
      { id: 'depot', title: 'Sécurité au dépôt', icon: 'bus-front', details: [depotTip, tips[0]] },
    ],
  },
];
