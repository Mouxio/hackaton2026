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
| TODO            | Termes métier TransDev                                                                                     |
