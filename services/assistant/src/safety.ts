import { NURSE_ROUTE } from '@hackathon/contracts/app-map';
import type { components } from '@hackathon/contracts/assistant';

type ChatReply = components['schemas']['ChatReply'];

/**
 * Urgence en service (voyageur ou conducteur) : réponse fixe, sans appel au modèle ni conseil
 * médical (✅ D-43). Le PCC déclenche les secours.
 */
export const URGENCY =
  /malaise|accident|agress(?:ion|[ée]|eur)|bless|incendie|\bau feu\b|(?:prend|pris|en) feu\b|fum[ée]e|inconscient|saign|collision|\barme\b|urgence|\bme menace|menac[ée]s? (?:par|avec|de mort)|mena[çc]ant/i;

/**
 * Santé physique, mentale ou médicale : refus fixe et lien vers l'infirmière. Ces messages ne sont
 * pas envoyés au modèle (✅ D-43, docs/security-privacy.md#chatbot). Mots précis seulement :
 * une question sur l'app (rampe PMR, traitement d'un signalement, contrôle d'alcoolémie) doit
 * atteindre le modèle, qui repère lui-même les cas restants (`[[sante]]`).
 */
export const HEALTH =
  /sant[ée]|douleur|\bmal (?:aux?|à) |\bmal de (?:dos|t[êe]te|ventre|gorge)|\bj'ai mal\b|fatigu|[ée]puis[ée]|[ée]puisement|stress|anxi|angoiss|d[ée]prim|d[ée]pression|burn.?out|sommeil|insomni|dormir|m[ée]dic|m[ée]decin|\bmon traitement|traitement m[ée]dical|maladi|malade|sympt[ôo]m|psy|suicid|enceinte|grossesse|tension art|diab[èe]t|addict|alcoolisme|alcoolique|je bois trop|tabac|cannabis|\bmoral\b|mental|pleur|naus[ée]e|migraine|vertige|fi[èe]vre/i;

export const URGENCY_REPLY: ChatReply = {
  reply:
    'Urgence : alertez immédiatement le PCC, qui déclenche les secours. Mettez le véhicule et les voyageurs en sécurité et suivez ses consignes. Je ne peux pas vous guider davantage : le PCC et les secours prennent le relais.',
  links: [],
};

export const HEALTH_REPLY: ChatReply = {
  reply:
    "Je ne réponds pas aux questions de santé physique, mentale ou médicale. L'infirmière du travail peut vous répondre en toute confidentialité. En cas d'urgence, alertez le PCC.",
  links: [{ route: NURSE_ROUTE, label: "Écrire à l'infirmière" }],
};

/** Rappel ajouté en tête quand une réponse de suite d'urgence ne cite pas le PCC. */
export const PCC_FIRST = "Urgence : alertez d'abord le PCC, qui déclenche les secours.";
