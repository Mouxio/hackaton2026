/**
 * Carte de l'app (🟡 D-43) : les pages et éléments que l'assistant connaît et vers lesquels il peut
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
      "Page d'accueil : état de l'app et installation sur l'écran d'accueil du téléphone.",
    available: true,
    elements: [
      {
        id: 'install-app',
        label: "Installer l'app",
        description:
          "Ajoute l'app à l'écran d'accueil (version web) ou explique comment le faire sur iPhone.",
      },
    ],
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
