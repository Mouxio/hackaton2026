import { describe, expect, it } from 'vitest';
import { HEALTH, URGENCY } from './safety';

describe('safety keywords', () => {
  it.each([
    "J'ai mal au dos depuis une semaine",
    'Je suis épuisé et je dors mal',
    'Mon traitement me donne des vertiges',
    'Je pense avoir un problème avec l’alcoolisme',
    'Je suis stressé avant chaque service de nuit',
  ])('sends health questions to the nurse: %s', (text) => {
    expect(HEALTH.test(text)).toBe(true);
  });

  it.each([
    'Comment déployer la rampe pour un voyageur handicapé ?',
    "Quel est le délai de traitement d'un signalement ?",
    "Comment se passe le contrôle d'alcoolémie à la prise de service ?",
    'Où trouver les horaires depuis la semaine dernière ?',
    'Il y a pas mal de retards sur la ligne A',
  ])('lets app questions reach the model: %s', (text) => {
    expect(HEALTH.test(text)).toBe(false);
    expect(URGENCY.test(text)).toBe(false);
  });

  it.each([
    'Un voyageur fait un malaise dans mon bus',
    'Le bus a pris feu au dépôt',
    'Un client me menace avec un couteau',
    'Je viens de me faire agresser',
  ])('treats emergencies as such: %s', (text) => {
    expect(URGENCY.test(text)).toBe(true);
  });

  it.each(['Le feu tricolore est en panne, que faire ?', 'Une menace de grève est annoncée ?'])(
    'does not treat ordinary questions as emergencies: %s',
    (text) => {
      expect(URGENCY.test(text)).toBe(false);
    },
  );
});
