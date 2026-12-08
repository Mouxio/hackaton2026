import type { IconName } from '../../shared/Icon';
import type { DangerStatus, EventNature, ReportCategoryId, Severity } from './reportTypes';

export const natures: Record<EventNature, { label: string; description: string; icon: IconName }> =
  {
    accident: { label: 'Accident', description: 'Un accident s’est produit.', icon: 'collision' },
    'near-miss': {
      label: 'Presque-accident',
      description: 'Un accident a été évité de justesse.',
      icon: 'shield-check',
    },
    daily: {
      label: 'Autre événement',
      description: 'Un incident du quotidien, un risque ou une suggestion.',
      icon: 'clipboard-check',
    },
  };

export const categories: Record<
  ReportCategoryId,
  {
    label: string;
    icon: IconName;
    service: string;
    contextLabel: string;
    contextExample: string;
    titleExample: string;
  }
> = {
  safety: {
    label: 'Sécurité et situation à risque',
    icon: 'triangle-alert',
    service: 'Prévention & sécurité',
    contextLabel: 'Lieu du danger',
    contextExample: 'Ex. quai, dépôt, arrêt',
    titleExample: 'Ex. Passage obstrué',
  },
  vehicle: {
    label: 'Matériel et véhicule',
    icon: 'bus-front',
    service: 'Maintenance',
    contextLabel: 'Véhicule ou équipement',
    contextExample: 'Ex. bus 124, rétroviseur',
    titleExample: 'Ex. Rétroviseur endommagé',
  },
  infrastructure: {
    label: 'Infrastructure',
    icon: 'building-2',
    service: 'Service technique',
    contextLabel: 'Lieu ou installation',
    contextExample: 'Ex. dépôt, arrêt, bâtiment',
    titleExample: 'Ex. Éclairage défectueux',
  },
  work: {
    label: 'Organisation et vie au travail',
    icon: 'users',
    service: 'Exploitation',
    contextLabel: 'Service ou contexte',
    contextExample: 'Ex. planning, communication',
    titleExample: 'Ex. Information manquante',
  },
  idea: {
    label: 'Suggestion d’amélioration',
    icon: 'lightbulb',
    service: 'Exploitation',
    contextLabel: 'Service concerné',
    contextExample: 'Ex. exploitation, maintenance',
    titleExample: 'Ex. Améliorer la signalétique',
  },
};

export const severityLabels: Record<Severity, string> = {
  low: 'Faible',
  moderate: 'Modérée',
  high: 'Élevée',
};
export const dangerLabels: Record<DangerStatus, string> = {
  unknown: 'Je ne sais pas',
  yes: 'Oui',
  no: 'Non',
};
export const fieldLimits = { title: 100, context: 120, description: 1000 };
export function severityLabel(nature?: EventNature) {
  return nature === 'near-miss' ? 'Gravité potentielle' : 'Gravité estimée';
}
