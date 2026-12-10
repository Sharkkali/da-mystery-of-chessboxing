// Pont ESM -> global : expose la classe Chess de chess.js dans window.Chess
import { Chess } from './chess.min.js';
window.Chess = Chess;
// Les modules ESM s'exécutent APRÈS les scripts classiques : on prévient le jeu que Chess est prêt.
window.dispatchEvent(new Event('chess-ready'));
