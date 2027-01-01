import React, { memo, useState } from 'react';
import { Timer, Heart, Trophy, Upload, Crosshair, Play, RotateCcw, Search, Crown } from 'lucide-react';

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
  bpSource,
  setBpSource,
  ownBpCount,
  survivalMode,
  survivalLives,
  survivalStreak,
  survivalBest,
  survivalOver,
  onToggleSurvival,
  onRestartSurvival,
  solitaireGames,
  currentSolitaire,
  setSelectedSolitaireId,
  solPoints,
  solMaxPoints,
  perfElo,
  solStep,
  solitaireBestMap,
  onShowSolitaireMove,
  onLoadCustomSolitairePgn,
  coordActive,
  coordTimeLeft,
  coordTarget,
  coordScore,
  coordBest,
  coordFeedback,
  onStartCoordSprint,
  onStopCoordSprint,
  tacticScanActive,
  tacticScanTimeLeft,
  tacticScanPrompt,
  tacticScanScore,
  tacticScanFeedback,
  onStartTacticScan,
  onStopTacticScan,
  onSkipTacticScan,
  pawnBlitzDrills,
  pawnBlitzIndex,
  setPawnBlitzIndex,
  pawnBlitzAnswered,
  pawnBlitzTimeLeft,
  pawnBlitzScore,
  onPawnBlitzAnswer
}) {
  const [solPgnOpen, setSolPgnOpen] = useState(false);
  const [solPgnText, setSolPgnText] = useState('');
  const [solPgnSide, setSolPgnSide] = useState('white');
  const [solPgnStartMove, setSolPgnStartMove] = useState(10);
  const [solPgnErr, setSolPgnErr] = useState('');

  const curPawnBlitz = pawnBlitzDrills?.length > 0 ? pawnBlitzDrills[pawnBlitzIndex % pawnBlitzDrills.length] : null;

  return (
    <div className="salon-card rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 border-b border-stone-800 pb-3">
        {[
          { id: 'blunder', label: '⚡ Blunder', cls: 'bg-rose-600 text-white' },
          { id: 'solitaire', label: '♟️ Solitaire', cls: 'bg-amber-500 text-stone-950' },
          { id: 'coords', label: '🎯 Felder', cls: 'bg-sky-500 text-stone-950' },
          { id: 'tactic_scan', label: '🔍 Check', cls: 'bg-purple-600 text-white' },
          { id: 'pawn_blitz', label: '👑 Bauern', cls: 'bg-emerald-600 text-white' }
        ].map((t) => (
          <button key={t.id} onClick={() => setDrillSubMode(t.id)} className={`py-2 px-1.5 rounded-xl text-[11px] font-bold transition cursor-pointer ${drillSubMode === t.id ? `${t.cls} shadow` : 'bg-stone-800 text-stone-300 hover:bg-stone-700'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {drillSubMode === 'blunder' ? (
        <div className="space-y-4 text-xs">
          {setBpSource && (
            <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-stone-950 border border-stone-800">
              <span className="text-[11px] text-stone-400 font-bold">Drill-Quelle:</span>
              <div className="flex gap-1.5">
                <button onClick={() => setBpSource('standard')} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${bpSource !== 'own' ? 'bg-rose-600 text-white' : 'bg-stone-900 text-stone-400 border border-stone-700'}`}>Standard (20)</button>
                <button disabled={!ownBpCount} onClick={() => setBpSource('own')} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer disabled:opacity-40 ${bpSource === 'own' ? 'bg-cyan-600 text-white' : 'bg-stone-900 text-stone-300 border border-stone-700'}`}>Meine Partien ({ownBpCount || 0})</button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-rose-300">Aufgabe {(bpIndex % Math.max(1, bpTotal)) + 1} / {bpTotal} • {currentBp?.rating}</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {onToggleSurvival && (
                <button onClick={onToggleSurvival} className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 border cursor-pointer transition ${survivalMode ? 'bg-rose-600 border-rose-400 text-white shadow' : 'bg-stone-900 border-stone-700 text-rose-300 hover:bg-stone-800'}`}>
                  <Heart className="w-3.5 h-3.5" /> {survivalMode ? 'Survival: AN' : 'Survival (3 ❤️)'}
                </button>
              )}
              <button onClick={() => setBpTimerOn((t) => !t)} className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 border cursor-pointer transition ${bpTimerOn ? 'bg-rose-500/20 border-rose-500 text-rose-300' : 'bg-stone-900 border-stone-700 text-stone-400'}`}>
                <Timer className="w-3.5 h-3.5" /> {bpTimerOn ? `${bpTimeLeft}s` : '15s: AUS'}
              </button>
              {!survivalMode && <span className="px-2 py-1 rounded bg-stone-800 text-emerald-300 font-bold">{bpScore.right}/{bpScore.total}</span>}
            </div>
          </div>

          {survivalMode && (
            <div className="p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/45 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {[0, 1, 2].map((i) => <Heart key={i} className={`w-4 h-4 ${i < survivalLives ? 'text-rose-500 fill-rose-500' : 'text-stone-700'}`} />)}
                <span className="ml-2 font-extrabold text-amber-300">Serie: {survivalStreak}</span>
              </div>
              <span className="text-[11px] text-stone-300 flex items-center gap-1 font-bold"><Trophy className="w-3.5 h-3.5 text-amber-400" /> Rekord: {survivalBest}</span>
            </div>
          )}

          {survivalMode && survivalOver ? (
            <div className="p-5 rounded-xl bg-stone-950 border border-rose-500/60 text-center space-y-3">
              <div className="text-lg font-extrabold text-rose-300">Survival beendet!</div>
              <p className="text-stone-200 text-sm">Deine Serie: <strong className="text-amber-300">{survivalStreak}</strong> • Bestmarke: <strong className="text-emerald-300">{survivalBest}</strong></p>
              <button onClick={onRestartSurvival} className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><RotateCcw className="w-4 h-4" /> Neue Survival-Runde starten</button>
            </div>
          ) : currentBp ? (
            <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
              <div className="font-bold text-white text-sm">{currentBp.title}</div>
              <p className="text-stone-400">Ein Zug ist solide/stark, der andere ist ein schwerer Patzer. Welchen wählst du?</p>
              <div className="grid grid-cols-2 gap-3">
                {[{ key: 'A', opt: currentBp.optionA }, { key: 'B', opt: currentBp.optionB }].map(({ key, opt }) => {
                  const isSafe = currentBp.safeOption === key;
                  const isPicked = bpAnswered === key;
                  let cls = 'bg-stone-900 border-stone-700 hover:border-amber-400 text-white';
                  if (bpAnswered) {
                    if (isSafe) cls = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                    else if (isPicked) cls = 'bg-rose-950/60 border-rose-500 text-rose-200';
                    else cls = 'bg-stone-900/50 border-stone-800 text-stone-500';
                  }
                  return (
                    <button key={key} disabled={Boolean(bpAnswered)} onClick={() => onBpAnswer(key)} className={`p-3.5 rounded-xl border text-center font-mono text-base font-extrabold transition cursor-pointer disabled:cursor-default ${cls}`}>
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {bpAnswered && (
                <div className="space-y-3 pt-2 border-t border-stone-800">
                  <p className="text-stone-200 leading-relaxed">{currentBp.explanation}</p>
                  <div className="flex justify-end">
                    <button onClick={() => setBpIndex((i) => i + 1)} className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer">Nächster Reflex-Drill →</button>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      ) : drillSubMode === 'solitaire' ? (
        <div className="space-y-4 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-amber-300">Meisterpartien ({solitaireGames.length})</span>
            {onLoadCustomSolitairePgn && (
              <button onClick={() => { setSolPgnOpen((o) => !o); setSolPgnErr(''); }} className="px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-amber-300 font-bold flex items-center gap-1 cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> {solPgnOpen ? 'Schließen' : 'Eigene GM-PGN laden'}
              </button>
            )}
          </div>
          {solPgnOpen && (
            <div className="p-3 rounded-xl bg-stone-950 border border-amber-700/45 space-y-2">
              <textarea rows={3} value={solPgnText} onChange={(e) => setSolPgnText(e.target.value)} placeholder="PGN einer Meisterpartie hier einfügen..." className="w-full rounded-lg bg-stone-900 border border-stone-700 p-2 font-mono text-[11px] text-stone-100" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button onClick={() => setSolPgnSide('white')} className={`px-2 py-0.5 rounded font-bold cursor-pointer ${solPgnSide === 'white' ? 'bg-stone-100 text-stone-950' : 'bg-stone-800 text-stone-300'}`}>Weiß</button>
                  <button onClick={() => setSolPgnSide('black')} className={`px-2 py-0.5 rounded font-bold cursor-pointer ${solPgnSide === 'black' ? 'bg-stone-600 text-white' : 'bg-stone-800 text-stone-300'}`}>Schwarz</button>
                  <label className="text-stone-400 flex items-center gap-1">Ab Zug:<input type="number" min={1} max={40} value={solPgnStartMove} onChange={(e) => setSolPgnStartMove(Number(e.target.value) || 1)} className="w-12 rounded bg-stone-900 border border-stone-700 px-1.5 py-0.5 text-stone-100 text-center" /></label>
                </div>
                <button onClick={() => { const err = onLoadCustomSolitairePgn(solPgnText, solPgnSide, solPgnStartMove); if (err) setSolPgnErr(err); else { setSolPgnErr(''); setSolPgnText(''); setSolPgnOpen(false); } }} className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold cursor-pointer">
                  Als Solitaire starten
                </button>
              </div>
              {solPgnErr && <div className="text-rose-300 font-semibold">{solPgnErr}</div>}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
            {solitaireGames.map((sg) => {
              const bestElo = solitaireBestMap?.[sg.id];
              return (
                <button key={sg.id} onClick={() => setSelectedSolitaireId(sg.id)} className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${sg.id === currentSolitaire.id ? 'bg-amber-950/40 border-amber-500 text-white' : 'bg-stone-950/70 border-stone-800 text-stone-300 hover:border-stone-700'}`}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold line-clamp-1">{sg.title}</span>
                    {bestElo && <span className="px-1.5 py-0.5 rounded bg-emerald-950/60 text-emerald-300 font-mono text-[10px] shrink-0">★ {bestElo}</span>}
                  </div>
                  <div className="text-[11px] text-stone-400 line-clamp-1">{sg.subtitle}</div>
                </button>
              );
            })}
          </div>
          <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-amber-300">{currentSolitaire.title}</span>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-stone-800 text-stone-200 font-mono">{solPoints} / {solMaxPoints} Pkt.</span>
                {perfElo !== null && <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">~{perfElo} Elo</span>}
              </div>
            </div>
            <p className="text-stone-300">Errate die Züge von <strong>{currentSolitaire.side === 'white' ? 'Weiß' : 'Schwarz'}</strong> direkt auf dem Brett! (Fortschritt: {solStep} / {currentSolitaire.moves.length} Halbzüge • Auch Stockfish Top-3 gibt Teilpunkte!)</p>
            {solStep < currentSolitaire.moves.length && (
              <button onClick={onShowSolitaireMove} className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-300 font-semibold cursor-pointer">Meisterzug auflösen ({currentSolitaire.moves[solStep]})</button>
            )}
          </div>
        </div>
      ) : drillSubMode === 'coords' ? (
        <div className="space-y-4 text-xs">
          <div className="p-4 rounded-xl bg-stone-950 border border-sky-500/40 space-y-3 text-center">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sky-300 flex items-center gap-1.5"><Crosshair className="w-4 h-4" /> 60-Sekunden Koordinaten-Sprint</span>
              <span className="px-2 py-0.5 rounded bg-stone-900 border border-stone-700 text-amber-300 font-bold flex items-center gap-1"><Trophy className="w-3.5 h-3.5" /> Rekord: {coordBest}</span>
            </div>
            {coordActive ? (
              <div className="space-y-3 py-2">
                <div className="flex items-center justify-center gap-4 text-sm font-mono font-bold">
                  <span className={coordTimeLeft <= 10 ? 'text-rose-400' : 'text-amber-300'}>⏱ {coordTimeLeft}s</span>
                  <span className="text-emerald-300">Treffer: {coordScore}</span>
                </div>
                <div className="text-stone-400">Tippe auf dem Brett so schnell wie möglich auf:</div>
                <div className="text-5xl font-black font-mono text-white tracking-wider py-2">{coordTarget}</div>
                {coordFeedback && <div className={`font-bold text-xs ${coordFeedback.ok ? 'text-emerald-400' : 'text-rose-400'}`}>{coordFeedback.text}</div>}
                <button onClick={onStopCoordSprint} className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold cursor-pointer">Sprint abbrechen</button>
              </div>
            ) : (
              <div className="space-y-3 py-2">
                <p className="text-stone-300 leading-relaxed">Trainiere dein blindes Brett-Gefühl: Tippe 60 Sekunden lang jedes angezeigte Feld so schnell wie möglich an!</p>
                {coordScore > 0 && <div className="text-emerald-300 font-bold text-sm">Letzte Runde: {coordScore} Treffer!</div>}
                <button onClick={onStartCoordSprint} className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-stone-950 font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><Play className="w-4 h-4" /> 60s Koordinaten-Sprint starten</button>
              </div>
            )}
          </div>
        </div>
      ) : drillSubMode === 'tactic_scan' ? (
        <div className="space-y-4 text-xs">
          <div className="p-4 rounded-xl bg-stone-950 border border-purple-500/45 space-y-3 text-center">
            <div className="flex items-center justify-between">
              <span className="font-bold text-purple-300 flex items-center gap-1.5"><Search className="w-4 h-4" /> 60s Taktik- &amp; Drohungs-Scanner</span>
              <span className="px-2 py-0.5 rounded bg-stone-900 border border-stone-700 text-emerald-300 font-bold">Treffer: {tacticScanScore}</span>
            </div>
            {tacticScanActive ? (
              <div className="space-y-3 py-2">
                <div className="text-lg font-mono font-extrabold text-amber-300">⏱ {tacticScanTimeLeft}s</div>
                <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-500/45 text-sm font-bold text-white">{tacticScanPrompt}</div>
                {tacticScanFeedback && <div className={`font-bold text-xs ${tacticScanFeedback.ok ? 'text-emerald-400' : 'text-rose-400'}`}>{tacticScanFeedback.text}</div>}
                <div className="flex justify-center gap-2">
                  <button onClick={onSkipTacticScan} className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold cursor-pointer">Überspringen →</button>
                  <button onClick={onStopTacticScan} className="px-3 py-1.5 rounded-lg bg-rose-950 border border-rose-500/40 text-rose-200 font-bold cursor-pointer">Stopp</button>
                </div>
              </div>
            ) : (
              <div className="space-y-3 py-2">
                <p className="text-stone-300 leading-relaxed">Trainiere den 2-Sekunden-Blunder-Check: Tippe auf dem Brett blitzschnell das gesuchte <strong>Schachfeld</strong> oder die <strong>ungedeckte Figur</strong> an!</p>
                <button onClick={onStartTacticScan} className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer"><Play className="w-4 h-4" /> 60s Taktik-Scanner starten</button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-xs">
          {curPawnBlitz && (
            <div className="p-4 rounded-xl bg-stone-950 border border-emerald-500/45 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-emerald-300 flex items-center gap-1.5"><Crown className="w-4 h-4" /> Bauern-Blitz #{(pawnBlitzIndex % pawnBlitzDrills.length) + 1}/{pawnBlitzDrills.length}</span>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded font-mono font-bold ${pawnBlitzTimeLeft <= 3 ? 'bg-rose-950 text-rose-300' : 'bg-stone-900 text-amber-300'}`}>⏱ {pawnBlitzTimeLeft}s</span>
                  <span className="px-2 py-0.5 rounded bg-stone-800 text-emerald-300 font-bold">{pawnBlitzScore.right}/{pawnBlitzScore.total}</span>
                </div>
              </div>
              <div className="text-sm font-extrabold text-white">{curPawnBlitz.title}</div>
              <p className="text-stone-400">Quadratregel &amp; Opposition – wie geht dieses Bauernendspiel bei bestem Spiel aus?</p>
              <div className="grid grid-cols-3 gap-2">
                {[{ id: 'white', label: '⬜ Weiß gewinnt' }, { id: 'draw', label: '½ Remis' }, { id: 'black', label: '⬛ Schwarz gewinnt' }].map((btn) => {
                  const picked = pawnBlitzAnswered === btn.id;
                  const isRight = curPawnBlitz.answer === btn.id;
                  let cls = 'bg-stone-900 border-stone-700 hover:border-emerald-400 text-white';
                  if (pawnBlitzAnswered) cls = isRight ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200' : picked ? 'bg-rose-950/60 border-rose-500 text-rose-200' : 'bg-stone-900/50 border-stone-800 text-stone-500';
                  return <button key={btn.id} disabled={Boolean(pawnBlitzAnswered)} onClick={() => onPawnBlitzAnswer && onPawnBlitzAnswer(btn.id)} className={`py-3 px-2 rounded-xl border font-extrabold text-xs cursor-pointer disabled:cursor-default transition ${cls}`}>{btn.label}</button>;
                })}
              </div>
              {pawnBlitzAnswered && (
                <div className="space-y-2.5 pt-2 border-t border-stone-800">
                  <p className="text-stone-200 leading-relaxed">{curPawnBlitz.explanation}</p>
                  <div className="flex justify-end">
                    <button onClick={() => setPawnBlitzIndex((i) => i + 1)} className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer">Nächstes Bauernendspiel →</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
});

DrillsPanel.displayName = 'DrillsPanel';
export default DrillsPanel;
