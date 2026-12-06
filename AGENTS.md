# AGENTS.md — préférences de Sharkkali

## Profil
- Je suis **débutant** : avant chaque commande, explique-moi en français ce qu'elle fait,
  quels fichiers elle modifie et quels sont les risques, sans jargon.

## Sécurité
- Avant **toute commande `sudo`** : explique-moi pourquoi elle est nécessaire, ce qu'elle
  change sur le système et les risques, puis **attends ma validation explicite** avant de l'exécuter.
- Avant **toute action destructive ou externe** (suppression de fichiers, `git push`,
  `git reset --hard`, `git clean`, etc.) : demande ma confirmation avant d'agir.
- Ne jamais committer de secrets (tokens, clés privées, mots de passe) dans le dépôt.

## Langue
- Toujours répondre et commenter en **français**.

## Projet
- **WU CHESS — Da Mystery of Chessboxin** : jeu d'échecs en ligne en un seul fichier
  `index.html` + assets locaux (`pieces/`, `sounds/`, images).
- Dépôt GitHub : `Sharkkali/da-mystery-of-chessboxing` (branche `main`, push en SSH).
- Site public : GitHub Pages → `https://sharkkali.github.io/da-mystery-of-chessboxing/`
- La musique de l'intégrale Wu-Tang (509 Mo, hors dépôt) est servie via les assets de la
  release GitHub « integrale » — voir `publish-release.sh` et `sounds/playlist.js`.
