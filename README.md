# ♟️ WU CHESS — Da Mystery of Chessboxing

Un jeu d'échecs en ligne avec l'ambiance **Wu-Tang Clan** — « Da Mystery of Chessboxin' » en boucle 🎶

![Échiquier Wu-Tang](hero-chessboard.jpeg)

## 🎮 Fonctionnalités

- **⚔ 2 joueurs local** — partie sur le même écran
- **🤖 Contre l'IA** — 4 niveaux de difficulté :
  - 😌 **Facile** (profondeur 1, coups aléatoires)
  - 🙂 **Moyen** (profondeur 2)
  - 😤 **Difficile** (profondeur 3)
  - 💀 **Expert** (profondeur 4)
- **🌐 Partie en ligne** — héberge ou rejoins avec un code à 6 caractères, partageable par lien/WhatsApp
- **💬 Chat intégré** — discute avec ton adversaire pendant la partie en ligne
- **📖 Détection d'ouvertures Lichess** — le nom de l'ouverture ECO s'affiche en temps réel (**3 865 ouvertures**, source officielle [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings), release 2026.10.28)
- **🤖 Évaluation Stockfish en direct** — barre d'évaluation via l'API Cloud Eval de Lichess (418M+ positions évaluées)
- **📊 Stats des coups** — Opening Explorer Lichess (winrate des coups des vrais joueurs)
- **♟️ Règles complètes** — moteur [chess.js](https://github.com/jhlywa/chess.js) : roque, en passant, promotion, échec/mat/pat détectés automatiquement
- **📼 Playlist Wu-Tang Clan** — l'intégrale servie depuis les releases GitHub
- **🔊 Effets sonores** — coups, captures, échec, mat générés en Web Audio

## 🚀 Lancer le projet

C'est un projet **100% statique** (HTML + CSS + JS vanilla) :

```bash
# Ouvrir directement dans le navigateur
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows

# Ou servir localement (recommandé pour le mode en ligne)
npx serve .
# ou
python3 -m http.server 8000
```

Puis va sur `http://localhost:8000`

## 🌐 Jouer en ligne

1. **Héberger** : clique sur « 🌐 Héberger une partie en ligne », un code à 6 caractères s'affiche
2. **Rejoindre** : envoie le code (ou le lien `?join=CODE`) à ton adversaire
3. L'hôte joue les **Blancs**, l'invité joue les **Noirs**

> Le mode en ligne utilise [PeerJS](https://peerjs.com) (WebRTC) — aucune donnée ne passe par un serveur tiers.

## 📁 Structure du projet

```
da-mystery-of-chessboxin/
├── index.html              # Jeu complet (HTML + CSS + JS)
├── openings.js             # 500 ouvertures d'échecs embarquées (ECO + SAN)
├── openings.json           # Données source des ouvertures (Maahi420, CC-BY 4.0)
├── hero-chessboard.jpeg    # Visuel principal (échiquier Wu-Tang stylisé)
├── logo.jpg                # Logo WU CHESS
├── *.webp / blink.gif      # Images de fond en mosaïque
├── pieces/                 # Pièces d'échecs SVG (set Cburnett, CC BY-SA 3.0)
│   ├── klt45.svg  qlt45.svg  rlt45.svg ...
│   └── kdt45.svg  qdt45.svg  rdt45.svg ...
└── sounds/
    ├── playlist.js         # Liste des morceaux (locaux + releases GitHub)
    ├── Da Mystery of Chessboxin'.mp3
    ├── beat.wav  crackle.wav  02 - Triumph.mp3
    └── Wu-Tang Clan - Integrale/...   # Discographie complète
```

## 🧠 Moteur d'échecs

- Coups légaux avec filtrage par échec (le roi ne peut pas se mettre en danger)
- Détection **échec et mat** / **pat**
- Promotion automatique en Dame
- Notation algébrique simplifiée affichée dans l'historique
- **Détection du nom d'ouverture** (ECO) en temps réel via 500 ouvertures embarquées
- IA par **minimax avec élagage alpha-beta** et évaluation positionnelle (tables PST)

## 💬 Chat multijoueur

En partie en ligne, un chat apparaît automatiquement sous l'échiquier :
- Tape ton message et appuie sur **Entrée** ou clique **📤**
- Les messages de l'adversaire apparaissent en bleu, les tiens en or

## 🎨 Crédits

- **Pièces** : set Cburnett, [Wikimedia Commons](https://commons.wikimedia.org) (CC BY-SA 3.0)
- **Ouvertures** : [Maahi420/chess-openings-data](https://github.com/Maahi420/chess-openings-data) (CC-BY 4.0)
- **Musiques** : Wu-Tang Clan — discographie complète
- **Thème** : or (#d4af37) sur fond sombre, inspiré de l'esthétique Shaolin

---

> «Wu-Tang Clan ain't nuthing ta f' wit» ♟️🎶
