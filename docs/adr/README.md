# Décisions d'architecture (ADR)

Une décision structurante = un fichier `NNNN-titre-court.md` copié depuis [`0000-template.md`](0000-template.md), **et** une ligne dans le [registre des décisions](../decisions.md), qui donne son statut. L'ADR garde le raisonnement (contexte, options, conséquences).

Une décision validée ne se modifie plus : une nouvelle ADR la remplace (statut `♻️ Remplacée par NNNN`).

Pour éviter deux ADR avec le même numéro, ouvrir la PR en brouillon dès la création du fichier ; en cas de collision, la seconde PR renumérote.

| N°                                          | Décision                                                 | Statut                | Registre         |
| ------------------------------------------- | -------------------------------------------------------- | --------------------- | ---------------- |
| [0001](0001-une-base-web-deux-livrables.md) | Une base web, deux livrables (APK Capacitor + PWA)       | ♻️ Remplacée par 0002 | D-07             |
| [0002](0002-choix-framework-front.md)       | Framework front : React Native (Expo), APK + version web | ✅ Validée            | D-22, D-39, D-08 |
| [0003](0003-api-first-microservices.md)     | API-first et microservices                               | ✅ Validée            | D-10, D-11       |
| [0004](0004-chatbot-nemotron-openrouter.md) | Chatbot : Nemotron 3 Ultra gratuit via OpenRouter        | ✅ Validée            | D-42             |
| [0005](0005-assistant-app-sante.md)         | Assistant : carte de l'app, liens, santé et urgences     | 🟡 Proposée           | D-43             |
