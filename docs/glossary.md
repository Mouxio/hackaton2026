# Glossaire

| Terme           | Définition                                                                                                 |
| --------------- | ---------------------------------------------------------------------------------------------------------- |
| AAB             | Android App Bundle : format exigé par le Play Store                                                        |
| ADR             | Architecture Decision Record, voir [adr/](adr/README.md)                                                   |
| API-first       | Le contrat d'une API est écrit et relu avant son code, voir [api.md](api.md)                               |
| APK             | Paquet d'installation Android                                                                              |
| Config plugin   | Fonction Expo qui modifie le projet natif généré par `expo prebuild` (exemple : signature Android)         |
| Contrat         | Fichier OpenAPI `contracts/<service>.openapi.yaml` : routes, schémas, exemples d'un service                |
| D-xx            | Identifiant d'une décision du [registre](decisions.md)                                                     |
| Expo            | Outils et SDK autour de React Native : build, modules natifs, Expo Router, Expo Go                         |
| Gateway         | Worker public `hackathon-transdev` : sert la web app et route `/api/<service>/*`                           |
| GTFS / GTFS-RT  | Formats standards d'horaires de transport (théoriques / temps réel)                                        |
| Microservice    | Service autonome, avec son contrat, son code, son déploiement et son propriétaire                          |
| OpenAPI         | Format standard de description d'API HTTP                                                                  |
| Piste           | Option possible, non décidée : rien ne doit en dépendre                                                    |
| Prebuild        | `expo prebuild` : génère le projet Android depuis `app.config.ts` ; jamais modifié à la main               |
| PWA             | Progressive Web App : site installable, fonctionnant hors ligne                                            |
| React Native    | Framework qui affiche des composants natifs à partir de code React ; version web par react-native-web      |
| Service binding | Appel direct d'un Worker à un autre chez Cloudflare, sans passer par Internet                              |
| Service worker  | Script du navigateur qui met en cache l'app et permet le hors ligne (sans rapport avec les services d'API) |
| Simulation      | Réponse du gateway tirée des exemples du contrat, tant que le service n'existe pas (`X-Mock`)              |
| Worker          | Programme exécuté par Cloudflare au plus près de l'utilisateur                                             |

## Métier (réseau LiA)

Termes tirés du glossaire du dépôt du sujet (`04_Resources/Glossaire.md` : Livret d'accueil LiA, Règlement Intérieur 2022, Rapport RSE 2025-2026, Rapport d'activité LiA 2025). Seuls les termes utiles à l'app sont repris ici.

| Terme       | Définition                                                                                                                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AO          | Autorité organisatrice : Communauté urbaine Le Havre Seine Métropole                                                                                                                              |
| ARS         | Agence régionale de santé : diffuse les alertes sanitaires (canicule, grand froid)                                                                                                                |
| Battement   | Pause planifiée au terminus entre deux courses, qui absorbe les retards                                                                                                                           |
| BEP         | Bureau d'études et projets : conçoit les lignes et les horaires                                                                                                                                   |
| CAPA        | Cellule d'aide et de prévention des addictions, indépendante et confidentielle                                                                                                                    |
| CMT         | Centre de Maintenance Tramway (Grand Hameau) : atelier et remisage des rames                                                                                                                      |
| CSE / CSSCT | Comité social et économique / Commission santé, sécurité et conditions de travail                                                                                                                 |
| DSP         | Délégation de service public : contrat qui confie le réseau LiA à TDLH (2024-2029)                                                                                                                |
| DT          | Dépôt Toulouzan : atelier et dépôt bus                                                                                                                                                            |
| EPI         | Équipement de protection individuelle (ex. gilet haute visibilité obligatoire sur les dépôts)                                                                                                     |
| Extranet    | Site interne `transdevlehavre.fr` : actualités, évènements, plannings, infos pratiques                                                                                                            |
| FDS         | Feuille de service / Fiche de données de sécurité                                                                                                                                                 |
| FJ          | Fin de journée                                                                                                                                                                                    |
| GNV         | Gaz naturel pour véhicules, carburant d'une partie des bus                                                                                                                                        |
| HLP         | Haut-le-pied : véhicule qui circule sans voyageurs                                                                                                                                                |
| IS          | Isolateur de section (alimentation électrique du tramway)                                                                                                                                         |
| JESI        | Journal des évènements et des signalements                                                                                                                                                        |
| LAC         | Ligne aérienne de contact (caténaire du tramway)                                                                                                                                                  |
| LiA         | Lignes de l'Agglomération Havraise, marque du réseau de transport public                                                                                                                          |
| LiA de Nuit | Service nocturne 7j/7, de 00h30 à 5h00 (6h15 le dimanche)                                                                                                                                         |
| Mobi Me     | App conducteur de Transdev (compte nominatif) : planning, messages de l'exploitation, actualités, sondages, documents, demandes (voir [vision.md](vision.md#outils-et-dispositifs-déjà-en-place)) |
| MR          | Matériel roulant                                                                                                                                                                                  |
| PCC         | Poste de commandement centralisé : régule le trafic et coordonne les urgences                                                                                                                     |
| PDS         | Prise de service : début de vacation (pointage, récupération du véhicule, contrôles)                                                                                                              |
| PIC         | Poste d'information centralisé                                                                                                                                                                    |
| PIV / BIV   | Panneau / bandeau d'information voyageurs                                                                                                                                                         |
| PMR / UFR   | Personne à mobilité réduite / usager en fauteuil roulant (déploiement de la rampe)                                                                                                                |
| PNA         | Prime de non-accident                                                                                                                                                                             |
| QSE         | Qualité, sécurité, environnement : démarche et service de prévention des risques                                                                                                                  |
| RS          | Responsable de secteur                                                                                                                                                                            |
| Sabrage     | Franchissement d'un aiguillage de tramway mal positionné (incident critique)                                                                                                                      |
| SAE / SAEIV | Système d'aide à l'exploitation et à l'information voyageurs (suivi des véhicules)                                                                                                                |
| SI          | Signal d'itinéraire (signalisation tramway)                                                                                                                                                       |
| SIE         | Système informatique embarqué                                                                                                                                                                     |
| SIRI        | Norme européenne d'échange de données temps réel, utilisée par l'Open Data LiA                                                                                                                    |
| SST         | Sauveteur secouriste du travail                                                                                                                                                                   |
| STUP        | Dépistage de stupéfiants par test salivaire (Règlement Intérieur, art. 7)                                                                                                                         |
| TAD         | Transport à la demande : FiLBus (communes rurales), FlexiLiA (zone industrielle et portuaire), MobiFiL (personnes handicapées)                                                                    |
| TDLH        | Transdev Le Havre, exploitant du réseau LiA                                                                                                                                                       |
| TMS         | Troubles musculo-squelettiques (gestes répétitifs, postures)                                                                                                                                      |
| VT          | Véhicule terrain                                                                                                                                                                                  |
