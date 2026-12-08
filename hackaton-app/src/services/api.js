import { initialReports } from '../data/mockData'

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
})

// Adaptateur de démonstration. App.jsx conserve les ajouts en mémoire.
export function getReports() {
  return initialReports
}

export function createReport({ category, title, description }) {
  const date = new Date().toISOString()
  return {
    id: crypto.randomUUID(),
    category: category.id,
    title,
    description,
    service: category.service,
    status: 'received',
    date,
    timeline: [
      { title: 'Signalement reçu', date, description: 'La remontée a été enregistrée dans le prototype.' },
    ],
  }
}

export function formatDate(date) {
  return dateFormatter.format(new Date(date))
}
