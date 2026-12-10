'use strict';
/* ============================================================
   WU CHESS — moteur basé sur chess.js + données officielles Lichess
   - Règles complètes (roque, en passant, promotion) via chess.js
   - Ouvertures : base lichess-org/chess-openings (3865 ouvertures)
   - Cloud Eval API Lichess : évaluation Stockfish en direct
   - Opening Explorer API Lichess : stats des coups des joueurs
   ============================================================ */

/* Instance chess.js globale du jeu */
let CHESS = null;

/* ---------- Initialisation ---------- */
function engineInit() {
  CHESS = new Chess();
}

/* ---------- Conversion coordonnées <-> chess.js ---------- */
// Notre UI : r=0..7 (haut=noir), f=0..7 (gauche=a)  ->  square = file + rank (ex: 'e2')
function sq(r, f) {
  return 'abcdefgh'[f] + (8 - r);
}
function parseSq(s) {
  return { f: 'abcdefgh'.indexOf(s[0]), r: 8 - parseInt(s[1]) };
}

/* ---------- Coups légaux ---------- */
function engineLegalMoves(r, f) {
  if (!CHESS) return [];
  const moves = CHESS.moves({ square: sq(r, f), verbose: true });
  return moves.map(m => ({ to: parseSq(m.to), san: m.san, flags: m.flags, piece: m.piece, captured: m.captured }));
}
function engineAllLegalMoves(color) {
  const res = [];
  const moves = CHESS.moves({ verbose: true });
  for (const m of moves) {
    const from = parseSq(m.from);
    res.push({ from, to: parseSq(m.to), san: m.san, piece: m.piece, captured: m.captured });
  }
  return res;
}

/* ---------- Appliquer un coup ---------- */
// m = { from: {r,f}, to: {r,f}, promotion? }
function engineApplyMove(m) {
  if (!CHESS) return null;
  const move = {
    from: sq(m.from.r, m.from.f),
    to: sq(m.to.r, m.to.f),
    promotion: m.promotion || 'q'
  };
  const result = CHESS.move(move);
  return result; // null si illégal, sinon {san, captured, flags, ...}
}

/* ---------- État de la partie ---------- */
function engineTurn() { return CHESS ? CHESS.turn() : 'w'; }
function engineFen() { return CHESS ? CHESS.fen() : ''; }
function engineHistory() { return CHESS ? CHESS.history() : []; } // SAN array
function engineIsCheck() { return CHESS ? CHESS.inCheck() : false; }
function engineIsCheckmate() { return CHESS ? CHESS.isCheckmate() : false; }
function engineIsStalemate() { return CHESS ? CHESS.isStalemate() : false; }
function engineIsDraw() { return CHESS ? CHESS.isDraw() : false; }
function engineIsGameOver() { return CHESS ? CHESS.isGameOver() : false; }
function engineBoard() {
  // retourne board[r][f] = {c:'w'|'b', t:'p'|'n'|...} | null  (compatible UI)
  if (!CHESS) return [];
  const b = CHESS.board(); // b[r][f] avec r=0..7 haut (rank 8 -> 1), square {type, color}
  const out = [];
  for (let r = 0; r < 8; r++) {
    out.push([]);
    for (let f = 0; f < 8; f++) {
      const p = b[r][f];
      out[r].push(p ? { c: p.color, t: p.type } : null);
    }
  }
  return out;
}
function engineKingSquare(color) {
  if (!CHESS) return null;
  const b = CHESS.board();
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++)
    if (b[r][f] && b[r][f].type === 'k' && b[r][f].color === color) return { r, f };
  return null;
}

/* ---------- Ouvertures Lichess ---------- */
// Construit l'index : clé = séquence SAN jointe par espace -> ouverture la plus longue
let OPEN_INDEX = null;
function buildOpenIndex() {
  if (OPEN_INDEX) return OPEN_INDEX;
  OPEN_INDEX = {};
  for (const op of OPENINGS_LICHESS) {
    // PGN type "1. e4 e5 2. Nf3" -> on enlève les numéros
    const sans = op.m.replace(/\d+\./g, '').trim().split(/\s+/).filter(Boolean);
    const key = sans.join(' ');
    // garder la plus longue (la plus spécifique)
    if (!OPEN_INDEX[key] || sans.length > OPEN_INDEX[key].len) {
      OPEN_INDEX[key] = { e: op.e, n: op.n, len: sans.length };
    }
  }
  return OPEN_INDEX;
}
function findOpeningLichess(historySan) {
  const idx = buildOpenIndex();
  let best = null;
  // tester les préfixes de l'historique du plus long au plus court
  for (let len = historySan.length; len > 0; len--) {
    const key = historySan.slice(0, len).join(' ');
    if (idx[key]) { best = idx[key]; break; }
  }
  return best;
}

/* ---------- Cloud Eval API (Lichess) ---------- */
// Retourne une promesse {cp, mate, depth, bestMove} ou null
async function cloudEval(fen) {
  try {
    const url = 'https://lichess.org/api/cloud-eval?fen=' + encodeURIComponent(fen);
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!data.pvs || !data.pvs.length) return null;
    const pv = data.pvs[0];
    return {
      cp: pv.cp, mate: pv.mate, depth: data.depth,
      bestMove: pv.moves ? pv.moves.split(' ')[0] : null
    };
  } catch (e) { return null; }
}

/* ---------- Opening Explorer API (Lichess) ---------- */
// Stats des coups depuis la position courante — retourne {moves:[{san,white,draws,black,games}]} ou null
async function openingExplorer(fen) {
  try {
    const url = 'https://explorer.lichess.ovh/lichess?fen=' + encodeURIComponent(fen);
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const data = await resp.json();
    return data; // {white, draws, black, moves:[{uci,san,white,draws,black,games}]}
  } catch (e) { return null; }
}
