/**
 * Carte de l'app (✅ D-43) : les pages et éléments que l'assistant connaît et vers lesquels il peut
 * envoyer l'utilisateur. Le service assistant en fait ses consignes et n'accepte que ces liens ; le
 * front s'en sert pour ouvrir la page et mettre l'élément en évidence (`nativeID` = `id`).
 *
 * Une fonctionnalité qui ajoute une page ou un élément utile l'ajoute ici, dans la même PR.
 */
export interface AppElement {
  /** Identifiant stable, posé en `nativeID` sur l'élément. */
  id: string;
  label: string;
  /** Ce que l'utilisateur y trouve ou y fait : c'est ce que lit l'assistant. */
  description: string;
}

export interface AppPage {
  /** Route expo-router. */
  route: string;
  title: string;
  description: string;
  /** Faux tant que la page n'existe pas : l'assistant l'annonce sans y envoyer. */
  available: boolean;
  elements: AppElement[];
}

/** Page du chat avec l'infirmière : seule destination des questions de santé. */
export const NURSE_ROUTE = '/infirmiere';

export const APP_PAGES: AppPage[] = [
  {
    route: '/',
    title: 'Accueil',
    description:
      "Page d'accueil : accès rapide pour faire une remontée, dernière remontée et son suivi, réflexe sécurité du moment, actualités de l'équipe et, en bas de page, le bouton « Installation et diagnostic ».",
    available: true,
    elements: [
      {
        id: 'install-app',
        label: 'Installation et diagnostic',
        description:
          "Bouton « Installation et diagnostic » en bas de l'accueil : l'ouvrir affiche l'installation, qui ajoute l'app à l'écran d'accueil (version web) ou explique comment le faire sur iPhone.",
      },
    ],
  },
  {
    route: '/prevention',
    title: 'Prévention',
    description:
      "Bons réflexes du quotidien (conduite hivernale, prévention des agressions, vigilance) et actualités de l'équipe, triables par date ou par soutiens, que l'on peut soutenir.",
    available: true,
    elements: [],
  },
  {
    route: '/report',
    title: 'Signaler',
    description:
      "Faire une remontée au service concerné : risque de sécurité, matériel et véhicule, infrastructure, organisation du travail ou suggestion d'amélioration, avec un titre et une description. Ne remplace pas l'appel au PCC en cas d'urgence.",
    available: true,
    elements: [],
  },
  {
    route: '/tracking',
    title: 'Suivi',
    description:
      'Mes remontées : leur état (reçu, en cours, résolu), le service qui les traite et les étapes de leur traitement.',
    available: true,
    elements: [],
  },
  {
    route: NURSE_ROUTE,
    title: 'Infirmière',
    description:
      "Chat confidentiel avec l'infirmière du travail, pour toute question de santé physique, mentale ou médicale.",
    available: false,
    elements: [],
  },
];
