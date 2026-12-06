#!/usr/bin/env bash
# Publie WU CHESS sur GitHub :
#   1. push du dépôt (site léger, ~20 Mo) sur main
#   2. création de la release « integrale » + upload de chaque MP3 de l'intégrale
#      en asset (nommé comme dans sounds/playlist.js) pour le streaming direct.
# Prérequis : gh CLI authentifié (gh auth login) avec le scope « repo ».
set -euo pipefail
cd "$(dirname "$0")"

echo "==> Push du dépôt (main)"
git push -u origin main

echo "==> Création de la release 'integrale' (si absente)"
gh release create integrale \
  --title "Wu-Tang Clan — Intégrale (MP3)" \
  --notes "Assets audio servis par la playlist du site WU CHESS (voir sounds/playlist.js)." \
  2>/dev/null || gh release view integrale >/dev/null

DIR="sounds/Wu-Tang Clan - Integrale - Mp3 Full Albumz - 256 kbps - By FonFo"
echo "==> Upload des MP3 de l'intégrale comme assets de la release"
# gh < 2.63 n'a pas --name : on upload via un lien symbolique portant le nom d'asset voulu
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
find "$DIR" -type f -name '*.mp3' | sort | while IFS= read -r f; do
  rel="${f#sounds/}"
  asset="${rel//\//__}"
  echo "    $asset"
  ln -s "$(pwd)/$f" "$TMP/$asset"
  gh release upload integrale "$TMP/$asset" --clobber
done

echo "==> OK"
echo "Site (après activation de Pages) : https://sharkkali.github.io/da-mystery-of-chessboxing/"
echo "Release : https://github.com/Sharkkali/da-mystery-of-chessboxing/releases/tag/integrale"
