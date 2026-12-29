import React, { memo } from 'react';
import { Swords, CheckCircle2, Sparkles, Trophy, X } from 'lucide-react';

const SparringPanel = memo(function SparringPanel({
  sparringGroup,
  setSparringGroup,
  sparringAutoOpponent,
  setSparringAutoOpponent,
  sparringDifficulty,
  setSparringDifficulty,
  filteredSparrings,
  currentSparring,
  setSelectedSparringId,
  sparringDone,
  userMovesCount,
  game,
  fen,
  engineEval,
  showSparringHint,
  moveHistory,
  smartWinReady,
  onAcceptSmartWin,
  customSparring,
  onClearCustomSparring
}) {
  const userTurnChar = currentSparring.side === 'white' ? 'w' : 'b';
  const isStockfishTurn = game.turn() !== userTurnChar && !game.isGameOver();

  return (
    <div className="salon-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-emerald-400 flex items-center gap-2">
            <Swords className="w-5 h-5" />
            Sparring & Vorteilsverwertung ({filteredSparrings.length})
          </h2>
          <p className="text-xs text-stone-400">
            Endspiele & Mittelspiel-Verwertung mit Live-Blunder-Wächter.
          </p>
        </div>

        {/* Schalter: Auto-Gegner vs. Beide Seiten selbst ziehen */}
        <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-xl border border-stone-800 text-[11px]">
          <button
            onClick={() => setSparringAutoOpponent(true)}
            className={`px-2.5 py-1 rounded-lg font-bold transition ${
              sparringAutoOpponent
                ? 'bg-emerald-600 text-white'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Auto-Gegner
          </button>
          <button
            onClick={() => setSparringAutoOpponent(false)}
            className={`px-2.5 py-1 rounded-lg font-bold transition ${
              !sparringAutoOpponent
                ? 'bg-orange-500 text-stone-950'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Beide Seiten ziehen
          </button>
        </div>
      </div>

      {/* Schwierigkeits-Regler (nur aktiv im Auto-Gegner-Modus!) */}
      {sparringAutoOpponent && (
        <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-[11px]">
          <span className="text-stone-400 font-medium">Gegner-Stärke:</span>
          <div className="flex items-center gap-1">
            {[
              { id: 'club', label: 'Club 1600' },
              { id: 'turnier', label: 'Turnier 1900' },
              { id: 'max', label: 'Stockfish Max' }
            ].map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setSparringDifficulty(lvl.id)}
                className={`px-2.5 py-1 rounded-lg font-bold transition ${
                  sparringDifficulty === lvl.id
                    ? 'bg-amber-500 text-stone-950'
                    : 'bg-stone-900 text-stone-400 hover:text-stone-200'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Aktive benutzerdefinierte Stellung (aus Eröffnungen / Partien / Buch) */}
      {customSparring && (
        <div className="p-3 rounded-xl bg-sky-950/50 border border-sky-500/60 text-sky-100 text-xs flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-extrabold text-sky-300">
              Eigene Sparring-Stellung aktiv
            </div>
            <div className="text-[11px] text-sky-200/85">
              {customSparring.title} • Du spielst {customSparring.side === 'white' ? 'Weiß' : 'Schwarz'}
            </div>
          </div>
          {onClearCustomSparring && (
            <button
              onClick={onClearCustomSparring}
              className="px-2.5 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-bold flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Standard-Sparrings
            </button>
          )}
        </div>
      )}

      {/* Gruppen-Filter */}
      <div className="flex flex-wrap gap-1.5">
        {[
          'Alle',
          'Pflicht-Gewinne',
          'Praxis-Verwertung',
          'Mittelspiel-Verwertung',
          'Remis-Rettung'
        ].map((grp) => (
          <button
            key={grp}
            onClick={() => setSparringGroup(grp)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
              sparringGroup === grp
                ? 'bg-emerald-600 text-white'
                : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
            }`}
          >
            {grp}
          </button>
        ))}
      </div>

      {/* Aufgaben-Liste */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
        {filteredSparrings.map((sp) => {
          const isSel = sp.id === currentSparring.id;
          const isDone = sparringDone.includes(sp.id);
          return (
            <button
              key={sp.id}
              onClick={() => setSelectedSparringId(sp.id)}
              className={`p-2.5 rounded-xl border text-left text-xs transition flex items-start justify-between gap-2 ${
                isSel
                  ? 'bg-emerald-950/50 border-emerald-500 text-white'
                  : 'bg-stone-950/70 border-stone-800 text-stone-300 hover:border-stone-700'
              }`}
            >
              <div>
                <div className="font-semibold line-clamp-2">{sp.title}</div>
                <div className="text-[11px] text-stone-400 mt-0.5">
                  {sp.side === 'white' ? '⬜' : '⬛'}{' '}
                  {sp.goalType === 'win' ? '🏆 Gewinn' : '🛡️ Remis'} •{' '}
                  {sp.difficulty}
                </div>
              </div>
              {isDone && (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Smarte Gewinn-Erkennung (>= +6.0) */}
      {smartWinReady && (
        <div className="p-3.5 rounded-xl bg-emerald-950/65 border-2 border-emerald-500 text-emerald-100 text-xs flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="font-extrabold text-emerald-300">
                Technisch gewonnen! (Stockfish {engineEval?.evalText})
              </div>
              <div className="text-[11px] text-emerald-200/80">
                Du kannst die Aufgabe jetzt als gelöst abhaken oder noch bis Matt weiterspielen.
              </div>
            </div>
          </div>
          <button
            onClick={onAcceptSmartWin}
            className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold"
          >
            Als gewonnen abschließen ✓
          </button>
        </div>
      )}

      {/* Aktive Sparring-Infos */}
      <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3 text-xs leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`px-2 py-0.5 rounded font-bold border ${
              currentSparring.goalType === 'win'
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                : 'bg-sky-500/15 text-sky-300 border-sky-500/40'
            }`}
          >
            {currentSparring.goalText}
          </span>
          <span className="text-stone-400">
            Züge: <strong>{userMovesCount}</strong>
          </span>
        </div>

        {!sparringAutoOpponent && isStockfishTurn && (
          <div className="p-3 rounded-xl bg-orange-950/50 border border-orange-500/60 text-orange-100 flex items-center justify-between gap-2">
            <div>
              <div className="font-bold text-orange-300">
                Stockfish-Seite am Zug (ziehe den orangenen Pfeil!):
              </div>
              <div className="text-[11px] text-orange-200/80">
                Ziehe selbst für den Gegner – der Pfeil zeigt Stockfishs besten Zug.
              </div>
            </div>
            <span className="px-3 py-1 rounded-lg bg-orange-500 text-stone-950 font-mono font-extrabold text-sm">
              {engineEval?.fen === fen && engineEval?.bestMove?.san
                ? engineEval.bestMove.san
                : '…'}
            </span>
          </div>
        )}

        {showSparringHint && !isStockfishTurn && (
          <div className="p-3 rounded-xl bg-cyan-950/50 border border-cyan-500/50 text-cyan-100 flex items-center justify-between gap-2">
            <div>
              <div className="font-bold text-cyan-300">
                Bester Engine-Zug (türkiser Pfeil):
              </div>
              <div className="text-[11px] text-cyan-200/80">
                {engineEval?.source || 'Stockfish'} • Eval: {engineEval?.evalText || '+0.0'}
              </div>
            </div>
            <span className="px-3 py-1 rounded-lg bg-cyan-500 text-stone-950 font-mono font-extrabold text-sm">
              {engineEval?.fen === fen && engineEval?.bestMove?.san
                ? engineEval.bestMove.san
                : moveHistory.length === 0
                ? currentSparring.hintMove
                : '…'}
            </span>
          </div>
        )}

        <div className="p-3 rounded-xl bg-indigo-950/35 border border-indigo-500/35 text-stone-200">
          <div className="font-bold text-indigo-300 mb-1 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Technik-Konzept
          </div>
          <p>{currentSparring.concept}</p>
        </div>
      </div>
    </div>
  );
});

SparringPanel.displayName = 'SparringPanel';
export default SparringPanel;
