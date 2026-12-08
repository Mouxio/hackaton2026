/** Événement Chromium (Android, desktop) permettant de déclencher l'installation de la PWA. */
interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

/**
 * Appelle `onAvailable` quand le navigateur autorise une installation, avec la fonction qui l'ouvre.
 * Safari iOS n'émet jamais cet événement : l'installation y passe par Partager → « Sur l'écran d'accueil ».
 */
export function onInstallAvailable(
  onAvailable: (install: () => Promise<boolean>) => void,
): () => void {
  function handlePrompt(event: Event) {
    event.preventDefault();
    const prompt = event as BeforeInstallPromptEvent;
    onAvailable(async () => {
      await prompt.prompt();
      return (await prompt.userChoice).outcome === 'accepted';
    });
  }
  window.addEventListener('beforeinstallprompt', handlePrompt);
  return () => window.removeEventListener('beforeinstallprompt', handlePrompt);
}
