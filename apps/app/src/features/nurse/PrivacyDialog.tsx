import { PrivacyChoiceDialog } from '../../shared/PrivacyChoiceDialog';
import { privacyOptions } from './nurseService';
import type { MessagingCapabilities, PrivacyMode } from './nurseTypes';

const labels = {
  anonymous: {
    title: 'Conversation anonyme',
    description: 'Mode prévu pour ne pas révéler votre identité à l’infirmière.',
  },
  identified: {
    title: 'Conversation nominative',
    description: 'Mode prévu pour permettre à l’infirmière de vous identifier.',
  },
} as const;

export function PrivacyDialog({
  capabilities,
  busy,
  error,
  onConfirm,
  onCancel,
}: {
  capabilities: MessagingCapabilities;
  busy: boolean;
  error?: string;
  onConfirm: (mode: PrivacyMode) => void;
  onCancel: () => void;
}) {
  return (
    <PrivacyChoiceDialog
      title="Comment souhaitez-vous échanger ?"
      modes={privacyOptions(capabilities)}
      labels={labels}
      notice={
        capabilities.available
          ? 'Le mode choisi doit être confirmé par le service avant tout échange.'
          : 'Aperçu du futur service. Les modes de confidentialité ne sont pas encore opérationnels.'
      }
      confirmLabel={
        busy
          ? 'Ouverture…'
          : capabilities.available
            ? 'Démarrer la conversation'
            : 'Découvrir la messagerie'
      }
      busy={busy}
      error={error}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
}
