# 0001 — Une base web, deux livrables

- Statut : ♻️ Remplacée par l'[ADR 0002](0002-choix-framework-front.md) ([D-07](../decisions.md#remplacées) → D-22, D-39)
- Date : 2026-12-07
- Décideurs : @R-luiz

## Contexte

Il faut un APK installable sur Android et une application utilisable sur iOS sans passer par l'App Store (pas de compte développeur Apple, pas de délai de revue pendant un hackathon). L'équipe est de quatre personnes, la stack front n'est pas encore choisie.

## Options

1. **Deux applications natives (Kotlin + Swift)** — meilleure intégration ; double effort, iOS impossible à distribuer hors App Store/TestFlight.
2. **React Native / Flutter** — une base native ; impose la stack, et la version iOS nécessite tout de même l'App Store.
3. **PWA + Trusted Web Activity (Bubblewrap)** — APK léger ; dépend d'un hébergement HTTPS et du Digital Asset Links, pas de mode hors ligne embarqué.
4. **PWA + Capacitor** — un seul code web ; l'APK embarque les fichiers (fonctionne sans hébergement), accès natif via plugins ; iOS servi par la PWA.

## Décision

Option 4. Contrat : `npm run build` produit un site statique dans `apps/web/dist/`, consommé à la fois par l'hébergement web et par `cap sync android`.

## Conséquences

- Le choix du framework UI reste libre ([ADR 0002](0002-choix-framework-front.md)).
- Les fonctionnalités natives doivent avoir un équivalent web ou un mode dégradé sur iOS ([architecture.md](../architecture.md#contraintes-par-plateforme)).
- Une app iOS native reste possible plus tard (`npx cap add ios`, nécessite un Mac et un compte Apple).
