import React, { memo } from 'react';
import { Timer } from 'lucide-react';

const DrillsPanel = memo(function DrillsPanel({
  drillSubMode,
  setDrillSubMode,
  bpIndex,
  setBpIndex,
  bpTotal,
  currentBp,
  bpAnswered,
  onBpAnswer,
  bpScore,
  bpTimerOn,
  setBpTimerOn,
  bpTimeLeft,
  solitaireGames,
  currentSolitaire,
  setSelectedSolitaireId,
  solPoints,
  solMaxPoints,
  perfElo,
  solStep,
  onShowSolitaireMove
}) {
  return (
    <div className="salon-card rounded-2xl p-5 space-y-4">
      <div className="flex gap-2 border-b border-stone-800 pb-3">
        <button
          onClick={() => setDrillSubMode('blunder')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
            drillSubMode === 'blunder'
              ? 'bg-rose-600 text-white shadow'
              : 'bg-stone-800 text-stone-300'
          }`}
        >
          ⚡ Blunder Preventer ({bpTotal})
        </button>
        <button
          onClick={() => setDrillSubMode('solitaire')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
            drillSubMode === 'solitaire'
              ? 'bg-amber-500 text-stone-950 shadow'
              : 'bg-stone-800 text-stone-300'
          }`}
        >
          ♟️ Solitaire Chess ({solitaireGames.length})
        </button>
      </div>

      {drillSubMode === 'blunder' ? (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-rose-300">
              Aufgabe {(bpIndex % bpTotal) + 1} / {bpTotal} • {currentBp.rating}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setBpTimerOn((t) => !t)}
                className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 border transition ${
                  bpTimerOn
                    ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                    : 'bg-stone-900 border-stone-700 text-stone-400'
                }`}
              >
                <Timer className="w-3.5 h-3.5" />
                {bpTimerOn ? `15s Blitz: ${bpTimeLeft}s` : '15s Timer: AUS'}
              </button>
              <span className="px-2 py-1 rounded bg-stone-800 text-emerald-300 font-bold">
                Treffer: {bpScore.right}/{bpScore.total}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
            <h3 className="text-sm font-bold text-white">{currentBp.title}</h3>
            <p className="text-stone-300">
              Vergleiche <strong>Option A</strong> und <strong>Option B</strong>{' '}
              im Kopf (Pfeile sind hier bewusst aus). Welcher Zug ist sicher?
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              {['A', 'B'].map((optKey) => {
                const opt =
                  optKey === 'A' ? currentBp.optionA : currentBp.optionB;
                const isSafe = currentBp.safeOption === optKey;
                let cls =
                  optKey === 'A'
                    ? 'bg-blue-950/40 border-blue-500/60 hover:bg-blue-900/50 text-blue-200'
                    : 'bg-orange-950/40 border-orange-500/60 hover:bg-orange-900/50 text-orange-200';
                if (bpAnswered) {
                  cls = isSafe
                    ? 'bg-emerald-950/70 border-emerald-500 text-emerald-200'
                    : 'bg-rose-950/70 border-rose-500 text-rose-200';
                }
                return (
                  <button
                    key={optKey}
                    disabled={Boolean(bpAnswered)}
                    onClick={() => onBpAnswer(optKey)}
                    className={`p-3.5 rounded-xl border-2 font-extrabold text-sm transition ${cls}`}
                  >
                    Option {optKey}: {opt.label}
                  </button>
                );
              })}
            </div>

            {bpAnswered && (
              <div className="p-3 rounded-xl bg-stone-900 border border-stone-700 space-y-2">
                <div
                  className={`font-bold ${
                    bpAnswered === currentBp.safeOption
                      ? 'text-emerald-400'
                      : 'text-rose-400'
                  }`}
                >
                  {bpAnswered === 'TIMEOUT'
                    ? 'Zeit abgelaufen (15s)!'
                    : bpAnswered === currentBp.safeOption
                    ? 'Stark! Patzer vermieden!'
                    : 'Achtung – das war der Patzer!'}
                </div>
                <p className="text-stone-200 leading-relaxed">
                  {currentBp.explanation}
                </p>
                <button
                  onClick={() => setBpIndex((i) => i + 1)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold"
                >
                  Nächster Blitz-Drill →
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-amber-300 font-bold">
              Punkte: {solPoints} / {solMaxPoints}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-300 font-extrabold">
              Performance-Elo: {perfElo}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-1">
            {solitaireGames.map((sg) => (
              <button
                key={sg.id}
                onClick={() => setSelectedSolitaireId(sg.id)}
                className={`p-2.5 rounded-xl border text-left transition ${
                  sg.id === currentSolitaire.id
                    ? 'bg-amber-950/40 border-amber-500 text-white'
                    : 'bg-stone-950 border-stone-800 text-stone-300'
                }`}
              >
                <div className="font-bold">{sg.title}</div>
                <div className="text-[11px] text-stone-400">{sg.subtitle}</div>
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-2.5">
            <p className="text-stone-200 leading-relaxed">
              Spiele verdeckt den Zug des Großmeisters! Exakter Meisterzug ={' '}
              <strong>3 Pkt</strong> • Starke Stockfish-Alternative ={' '}
              <strong>2 Pkt</strong> • Weiterer Versuch = <strong>1 Pkt</strong>.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-stone-400">
                Zug {solStep} / {currentSolitaire.moves.length}
              </span>
              {solStep < currentSolitaire.moves.length && (
                <button
                  onClick={onShowSolitaireMove}
                  className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold"
                >
                  Meisterzug zeigen
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

DrillsPanel.displayName = 'DrillsPanel';
export default DrillsPanel;
