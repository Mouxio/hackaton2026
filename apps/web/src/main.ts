import './style.css';
import { currentSignals, detectRuntime, isIos, type Runtime } from './platform';
import { onInstallAvailable } from './install';
import { fetchGreeting } from './features/hello/hello';

const RUNTIME_LABEL: Record<Runtime, string> = {
  'android-apk': 'APK Android',
  'installed-pwa': 'Web app installée',
  browser: 'Navigateur',
};

const runtime = detectRuntime(currentSignals());
const ios = isIos(navigator.userAgent, navigator.maxTouchPoints);

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <header class="bar">
    <h1>Hackathon TransDev</h1>
  </header>
  <main class="content">
    <section class="card">
      <h2>Bienvenue</h2>
      <p>Squelette de l'application : une seule base web, livrée en APK Android et en web app installable (Android + iOS).</p>
      <dl class="facts">
        <dt>Exécution</dt><dd data-testid="runtime">${RUNTIME_LABEL[runtime]}</dd>
        <dt>Réseau</dt><dd data-testid="network"></dd>
        <dt>Version</dt><dd data-testid="version">${__APP_VERSION__}</dd>
      </dl>
    </section>
    <section class="card">
      <h2>API</h2>
      <p>Réponse du service <code>hello</code> : <span data-testid="api"></span></p>
    </section>
    <section class="card" id="install" hidden>
      <h2>Installer l'application</h2>
      <p id="install-hint"></p>
      <button type="button" id="install-button" hidden>Installer</button>
    </section>
  </main>
`;

const network = app.querySelector<HTMLElement>('[data-testid="network"]')!;
const renderNetwork = () => {
  network.textContent = navigator.onLine ? 'En ligne' : 'Hors ligne';
  network.className = navigator.onLine ? 'ok' : 'warn';
};
window.addEventListener('online', renderNetwork);
window.addEventListener('offline', renderNetwork);
renderNetwork();

const api = app.querySelector<HTMLElement>('[data-testid="api"]')!;
fetchGreeting('TransDev').then(
  (message) => {
    api.textContent = message;
    api.className = 'ok';
  },
  () => {
    api.textContent = 'injoignable';
    api.className = 'warn';
  },
);

if (runtime === 'browser') {
  const section = app.querySelector<HTMLElement>('#install')!;
  const hint = app.querySelector<HTMLElement>('#install-hint')!;
  const button = app.querySelector<HTMLButtonElement>('#install-button')!;
  if (ios) {
    hint.textContent = "Dans Safari : bouton Partager, puis « Sur l'écran d'accueil ».";
    section.hidden = false;
  } else {
    onInstallAvailable((install) => {
      hint.textContent =
        "Ajoutez l'application à votre écran d'accueil, elle fonctionnera hors ligne.";
      section.hidden = false;
      button.hidden = false;
      button.onclick = async () => {
        if (await install()) section.hidden = true;
      };
    });
  }
}

// L'APK embarque déjà ses fichiers : le service worker ne sert qu'à la web app.
if (runtime !== 'android-apk') {
  void import('virtual:pwa-register').then(({ registerSW }) => registerSW({ immediate: true }));
}
