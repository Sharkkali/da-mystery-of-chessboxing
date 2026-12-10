// Pont ESM -> global : expose la classe Chess de chess.js dans window.Chess
import { Chess } from './chess.min.js';
window.Chess = Chess;
