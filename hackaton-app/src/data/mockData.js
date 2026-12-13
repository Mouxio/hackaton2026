export const driver = { firstName: 'Thomas', welcomeDate: 'Lundi 7 décembre' }

export const categories = [
  { id: 'safety', label: 'Risque de sécurité', service: 'Prévention & sécurité' },
  { id: 'vehicle', label: 'Matériel et véhicule', service: 'Maintenance' },
  { id: 'infrastructure', label: 'Infrastructure', service: 'Service technique' },
  { id: 'work', label: 'Organisation du travail', service: 'Exploitation' },
  { id: 'idea', label: 'Suggestion d’amélioration', service: 'Exploitation' },
]

export const tips = [
  { id: 'winter', category: 'Conduite hivernale', title: 'Chaussées glissantes', description: 'Réduisez votre vitesse, augmentez vos distances de sécurité et anticipez les freinages.' },
  { id: 'safety', category: 'Sécurité des conducteurs', title: 'Prévenir les agressions', description: 'Maintenez une distance de sécurité et prévenez le poste de contrôle selon la procédure de votre réseau.' },
  { id: 'fatigue', category: 'Santé au travail', title: 'Fatigue et vigilance', description: 'Repérez les signes de fatigue et signalez-les à l’exploitation. Faites une pause dans un lieu sûr.' },
]

export const statuses = {
  received: 'Reçu',
  progress: 'En cours',
  resolved: 'Résolu',
}

export const initialReports = [
  {
    id: 'TD-019',
    category: 'infrastructure',
    title: 'Éclairage du dépôt',
    description: 'Intervention terminée',
    status: 'resolved',
    service: 'Service technique',
    date: '2026-12-02',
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
    date: '2026-12-07',
    timeline: [
      { title: 'Signalement reçu', date: '2026-12-07' },
      { title: 'Diagnostic en cours', date: '2026-12-08', description: 'L’exploitation examine la visibilité à l’approche de l’arrêt.' },
    ],
  },
]

export const notifications = [
  { id: 'TD-019', message: 'L’éclairage du dépôt a été réparé.' },
]
