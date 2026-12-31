import React, { useState, useMemo } from 'react';
import { Chess } from 'chess.js';
import { X, Trash2, RotateCcw, Swords, Eraser } from 'lucide-react';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

const PIECE_UNICODE = {
  wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
  bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟'
};

const PALETTE = [
  ['wK', 'wQ', 'wR', 'wB', 'wN', 'wP'],
  ['bK', 'bQ', 'bR', 'bB', 'bN', 'bP']
];

function fenToBoardMap(fen) {
  const map = {};
  const placement = (fen || '').split(' ')[0] || '';
  const rows = placement.split('/');
  if (rows.length !== 8) return map;
  for (let r = 0; r < 8; r++) {
    let fIdx = 0;
    for (const ch of rows[r]) {
      if (ch >= '1' && ch <= '8') {
        fIdx += Number(ch);
      } else {
        const color = ch === ch.toUpperCase() ? 'w' : 'b';
        const type = ch.toUpperCase();
        if (fIdx < 8) map[`${FILES[fIdx]}${RANKS[r]}`] = `${color}${type}`;
        fIdx++;
      }
    }
  }
  return map;
}

function boardMapToFen(map, turn = 'w') {
  const rows = [];
  for (let r = 0; r < 8; r++) {
    let rowStr = '';
    let empty = 0;
    for (let f = 0; f < 8; f++) {
      const code = map[`${FILES[f]}${RANKS[r]}`];
      if (!code) empty++;
      else {
        if (empty > 0) { rowStr += String(empty); empty = 0; }
        rowStr += code[0] === 'w' ? code[1] : code[1].toLowerCase();
      }
    }
    if (empty > 0) rowStr += String(empty);
    rows.push(rowStr);
  }
  return `${rows.join('/')} ${turn} - - 0 1`;
}

export default function BoardEditorModal({ initialFen, onClose, onApplyFen }) {
  const [boardMap, setBoardMap] = useState(() =>
    fenToBoardMap(initialFen || '8/8/8/8/8/8/8/8 w - - 0 1')
  );
  const [selectedPiece, setSelectedPiece] = useState('wK');
  const [turn, setTurn] = useState(() => ((initialFen || '').split(' ')[1] === 'b' ? 'b' : 'w'));
  const [userSide, setUserSide] = useState('white');

  const generatedFen = useMemo(() => boardMapToFen(boardMap, turn), [boardMap, turn]);

  const validation = useMemo(() => {
    const pieces = Object.values(boardMap);
    const wKings = pieces.filter((p) => p === 'wK').length;
    const bKings = pieces.filter((p) => p === 'bK').length;
    if (wKings !== 1 || bKings !== 1) {
      return { ok: false, msg: 'Es wird genau 1 weißer König und 1 schwarzer König benötigt.' };
    }
    try {
      const g = new Chess();
      g.load(generatedFen);
      return { ok: true, msg: 'Gültige Schachstellung bereit!' };
    } catch {
      return { ok: false, msg: 'Ungültige Stellung (z. B. Bauer auf 1./8. Reihe oder gegnerischer König im Schach).' };
    }
  }, [boardMap, generatedFen]);

  const handleSquareClick = (sq) => {
    setBoardMap((prev) => {
      const next = { ...prev };
      if (selectedPiece === 'erase' || next[sq] === selectedPiece) {
        delete next[sq];
      } else {
        if (selectedPiece === 'wK' || selectedPiece === 'bK') {
          for (const k of Object.keys(next)) {
            if (next[k] === selectedPiece) delete next[k];
          }
        }
        next[sq] = selectedPiece;
      }
      return next;
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3 overflow-y-auto">
      <div className="bg-stone-900 border border-amber-800/50 rounded-2xl max-w-lg w-full p-4 sm:p-5 space-y-3.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-amber-100">Visueller Stellungs-Editor</h3>
            <p className="text-[11px] text-stone-400">Wähle eine Figur und tippe auf ein Feld zum Platzieren (erneutes Tippen löscht).</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="w-full max-w-[336px] mx-auto grid grid-cols-8 rounded-xl overflow-hidden border-2 border-amber-900/60 shadow-lg select-none">
          {RANKS.map((rank, rIdx) =>
            FILES.map((file, fIdx) => {
              const sq = `${file}${rank}`;
              const isLight = (rIdx + fIdx) % 2 === 0;
              const piece = boardMap[sq];
              return (
                <button
                  key={sq}
                  type="button"
                  onClick={() => handleSquareClick(sq)}
                  className="aspect-square flex items-center justify-center text-2xl sm:text-3xl leading-none cursor-pointer relative hover:brightness-110 transition"
                  style={{
                    backgroundColor: isLight ? '#f0d9b5' : '#b58863',
                    color: piece?.startsWith('w') ? '#ffffff' : '#111111',
                    textShadow: piece?.startsWith('w') ? '0 1px 2px rgba(0,0,0,0.85)' : '0 1px 1px rgba(255,255,255,0.35)'
                  }}
                  title={sq}
                >
                  {piece ? PIECE_UNICODE[piece] : ''}
                </button>
              );
            })
          )}
        </div>

        <div className="space-y-1.5">
          {PALETTE.map((row, rIdx) => (
            <div key={rIdx} className="grid grid-cols-6 gap-1.5">
              {row.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setSelectedPiece(code)}
                  className={`py-1.5 rounded-lg text-xl leading-none border cursor-pointer transition ${
                    selectedPiece === code
                      ? 'bg-amber-500/25 border-amber-400 shadow'
                      : 'bg-stone-950 border-stone-800 hover:border-stone-600'
                  }`}
                >
                  {PIECE_UNICODE[code]}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedPiece('erase')}
            className={`px-2.5 py-1.5 rounded-lg font-bold flex items-center gap-1 border cursor-pointer ${
              selectedPiece === 'erase' ? 'bg-rose-600 border-rose-400 text-white' : 'bg-stone-800 border-stone-700 text-stone-300'
            }`}
          >
            <Eraser className="w-3.5 h-3.5" /> Löschen
          </button>
          <button
            type="button"
            onClick={() => setBoardMap({ e1: 'wK', e8: 'bK' })}
            className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> Nur Könige
          </button>
          <button
            type="button"
            onClick={() => setBoardMap(fenToBoardMap('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'))}
            className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Start
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-stone-950 border border-stone-800">
          <div className="flex items-center justify-between gap-1">
            <span className="text-stone-400">Am Zug:</span>
            <div className="flex gap-1">
              <button type="button" onClick={() => setTurn('w')} className={`px-2 py-0.5 rounded font-bold cursor-pointer ${turn === 'w' ? 'bg-stone-100 text-stone-950' : 'bg-stone-800 text-stone-300'}`}>Weiß</button>
              <button type="button" onClick={() => setTurn('b')} className={`px-2 py-0.5 rounded font-bold cursor-pointer ${turn === 'b' ? 'bg-stone-600 text-white' : 'bg-stone-800 text-stone-300'}`}>Schwarz</button>
            </div>
          </div>
          <div className="flex items-center justify-between gap-1">
            <span className="text-stone-400">Ich spiele:</span>
            <div className="flex gap-1">
              <button type="button" onClick={() => setUserSide('white')} className={`px-2 py-0.5 rounded font-bold cursor-pointer ${userSide === 'white' ? 'bg-emerald-600 text-white' : 'bg-stone-800 text-stone-300'}`}>Weiß</button>
              <button type="button" onClick={() => setUserSide('black')} className={`px-2 py-0.5 rounded font-bold cursor-pointer ${userSide === 'black' ? 'bg-emerald-600 text-white' : 'bg-stone-800 text-stone-300'}`}>Schwarz</button>
            </div>
          </div>
        </div>

        <div className={`p-2 rounded-lg text-[11px] font-semibold border ${validation.ok ? 'bg-emerald-950/40 border-emerald-600/40 text-emerald-300' : 'bg-rose-950/40 border-rose-600/40 text-rose-300'}`}>
          {validation.msg}
        </div>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-3.5 py-2 rounded-xl bg-stone-800 text-stone-300 font-bold cursor-pointer">Abbrechen</button>
          <button type="button" disabled={!validation.ok} onClick={() => onApplyFen(generatedFen, userSide)} className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-extrabold flex items-center gap-1.5 cursor-pointer">
            <Swords className="w-4 h-4" /> Gegen Stockfish sparren
          </button>
        </div>
      </div>
    </div>
  );
}
