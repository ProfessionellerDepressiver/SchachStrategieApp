import React, { memo, useState } from 'react';
import {
  CheckCircle2,
  Sparkles,
  Trophy,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  List,
  Database,
  PlusCircle,
  Clock,
  Grid,
  Award
} from 'lucide-react';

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
  sparringHintLevel = 0,
  moveHistory,
  smartWinReady,
  onAcceptSmartWin,
  customSparring,
  onClearCustomSparring,
  syzygyResult,
  onLoadCustomFen,
  onOpenBoardEditor,
  sparringClockPreset,
  setSparringClockPreset,
  clockWhiteSec,
  clockBlackSec,
  sparringExam,
  onStartSparringExam,
  onStopSparringExam,
  ownGameEndgames,
  onStartOwnGameSparring,
  sparringMedals,
  sparringPrecision
}) {
  const [listOpen, setListOpen] = useState(false);
  const [fenOpen, setFenOpen] = useState(false);
  const [fenInput, setFenInput] = useState('');
  const [fenSide, setFenSide] = useState('white');
  const [fenError, setFenError] = useState('');

  const userTurnChar = currentSparring.side === 'white' ? 'w' : 'b';
  const isStockfishTurn = game.turn() !== userTurnChar && !game.isGameOver();
  const isCurrentDone = sparringDone.includes(currentSparring.id);

  const curIdx = filteredSparrings.findIndex((s) => s.id === currentSparring.id);
  const goOffset = (delta) => {
    if (filteredSparrings.length === 0) return;
    const base = curIdx >= 0 ? curIdx : 0;
    const nextIdx = (base + delta + filteredSparrings.length) % filteredSparrings.length;
    setSelectedSparringId(filteredSparrings[nextIdx].id);
  };

  return (
    <div className="salon-card rounded-2xl p-4 sm:p-5 space-y-3.5 text-xs">
      {/* Aktive benutzerdefinierte Stellung (aus Eröffnungen / Partien / Buch) */}
      {customSparring && (
        <div className="p-3 rounded-xl bg-sky-950/50 border border-sky-500/60 text-sky-100 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-extrabold text-sky-300">
              Eigene Sparring-Stellung aktiv
            </div>
            <div className="text-[11px] text-sky-200/85">
              {customSparring.title} • Du spielst{' '}
              {customSparring.side === 'white' ? 'Weiß' : 'Schwarz'}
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

      {sparringExam?.active && (
        <div className="p-3 rounded-xl bg-amber-950/55 border-2 border-amber-500/70 text-amber-100 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="font-extrabold text-amber-300">
                Endspiel-Prüfung: Aufgabe {sparringExam.index + 1} / {sparringExam.ids.length} ({sparringExam.passed} bestanden)
              </div>
              <div className="text-[11px] text-amber-200/80">Kein Tipp &amp; kein Zug-zurück – zeige echte Turnier-Technik!</div>
            </div>
          </div>
          {onStopSparringExam && (
            <button onClick={onStopSparringExam} className="px-2.5 py-1 rounded-lg bg-stone-900 border border-stone-700 text-stone-200 font-bold cursor-pointer">
              Prüfung beenden
            </button>
          )}
        </div>
      )}

      {(sparringMedals || sparringPrecision !== null) && (
        <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-stone-400 font-bold">Abzeichen:</span>
            <span className={`px-2 py-0.5 rounded font-bold border ${sparringDone.length >= 5 ? 'bg-amber-950/60 border-amber-700 text-amber-300' : 'bg-stone-900 border-stone-800 text-stone-500'}`}>🥉 Bronze ({Math.min(5, sparringDone.length)}/5)</span>
            <span className={`px-2 py-0.5 rounded font-bold border ${sparringDone.length >= 15 ? 'bg-stone-700/60 border-stone-400 text-stone-100' : 'bg-stone-900 border-stone-800 text-stone-500'}`}>🥈 Silber ({Math.min(15, sparringDone.length)}/15)</span>
            <span className={`px-2 py-0.5 rounded font-bold border ${sparringMedals?.goldExam ? 'bg-amber-500/25 border-amber-400 text-amber-200' : 'bg-stone-900 border-stone-800 text-stone-500'}`}>🥇 Gold {sparringMedals?.goldExam ? '✓' : '(5er-Prüfung)'}</span>
          </div>
          {sparringPrecision !== null && (
            <span className="px-2 py-0.5 rounded bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 font-mono font-bold">Präzision: {sparringPrecision}%</span>
          )}
        </div>
      )}

      {sparringClockPreset !== 'off' && (
        <div className="grid grid-cols-2 gap-2">
          <div className={`p-2.5 rounded-xl border flex items-center justify-between font-mono ${game.turn() === 'w' ? 'bg-stone-100 text-stone-950 border-amber-400 font-extrabold shadow' : 'bg-stone-950 text-stone-400 border-stone-800'} ${clockWhiteSec <= 20 ? '!border-rose-500 !text-rose-500' : ''}`}>
            <span className="text-[11px] font-sans font-bold">⬜ Weiß</span>
            <span className="text-base">{Math.floor(clockWhiteSec / 60)}:{String(clockWhiteSec % 60).padStart(2, '0')}</span>
          </div>
          <div className={`p-2.5 rounded-xl border flex items-center justify-between font-mono ${game.turn() === 'b' ? 'bg-stone-700 text-white border-amber-400 font-extrabold shadow' : 'bg-stone-950 text-stone-400 border-stone-800'} ${clockBlackSec <= 20 ? '!border-rose-500 !text-rose-400' : ''}`}>
            <span className="text-[11px] font-sans font-bold">⬛ Schwarz</span>
            <span className="text-base">{Math.floor(clockBlackSec / 60)}:{String(clockBlackSec % 60).padStart(2, '0')}</span>
          </div>
        </div>
      )}

      {/* Aktive Aufgabe + schnelle Vor/Zurück-Navigation ganz oben */}
      <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 mb-1">
              <span
                className={`px-2 py-0.5 rounded font-bold border text-[11px] ${
                  currentSparring.goalType === 'win'
                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                    : 'bg-sky-500/15 text-sky-300 border-sky-500/40'
                }`}
              >
                {currentSparring.goalType === 'win' ? '🏆 Gewinn' : '🛡️ Remis'}
              </span>
              <span className="text-[11px] text-stone-400">
                {currentSparring.side === 'white' ? '⬜ Weiß' : '⬛ Schwarz'} •{' '}
                {currentSparring.difficulty}
              </span>
              {isCurrentDone && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Gelöst
                </span>
              )}
            </div>
            <h2 className="text-sm sm:text-base font-extrabold text-white leading-snug">
              {currentSparring.title}
            </h2>
          </div>

          {!customSparring && filteredSparrings.length > 1 && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => goOffset(-1)}
                className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 cursor-pointer"
                title="Vorheriges Sparring"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-1.5 font-mono text-[11px] text-stone-400">
                {(curIdx >= 0 ? curIdx : 0) + 1}/{filteredSparrings.length}
              </span>
              <button
                onClick={() => goOffset(1)}
                className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                title="Nächstes Sparring"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Smarte Gewinn-Erkennung (>= +6.0) */}
        {smartWinReady && (
          <div className="p-3 rounded-xl bg-emerald-950/65 border-2 border-emerald-500 text-emerald-100 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <div className="font-extrabold text-emerald-300">
                  Technisch gewonnen! (Stockfish {engineEval?.evalText})
                </div>
                <div className="text-[11px] text-emerald-200/80">
                  Als gelöst abhaken oder bis Matt weiterspielen.
                </div>
              </div>
            </div>
            <button
              onClick={onAcceptSmartWin}
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold cursor-pointer"
            >
              Als gewonnen abschließen ✓
            </button>
          </div>
        )}

        {/* Zug-Hinweis (entweder Gegner-Zug bei Manuell oder Engine-Tipp) */}
        {!sparringAutoOpponent && isStockfishTurn && (
          <div className="p-3 rounded-xl bg-orange-950/50 border border-orange-500/60 text-orange-100 flex items-center justify-between gap-2">
            <div>
              <div className="font-bold text-orange-300">
                Gegner am Zug (ziehe den orangenen Pfeil):
              </div>
              <div className="text-[11px] text-orange-200/80">
                Oder schalte unten auf „Auto-Gegner“ um.
              </div>
            </div>
            <span className="px-3 py-1 rounded-lg bg-orange-500 text-stone-950 font-mono font-extrabold text-sm">
              {engineEval?.fen === fen && engineEval?.bestMove?.san
                ? engineEval.bestMove.san
                : '…'}
            </span>
          </div>
        )}

        {/* Optionale Lichess Syzygy 7-Steiner-Tablebase (exakt!) */}
        {syzygyResult && syzygyResult.fen === fen && (
          <div
            className={`px-3 py-2 rounded-xl border text-[11px] font-bold flex flex-wrap items-center justify-between gap-2 ${
              syzygyResult.tone === 'win'
                ? 'bg-emerald-950/55 border-emerald-500/50 text-emerald-200'
                : syzygyResult.tone === 'loss'
                ? 'bg-rose-950/55 border-rose-500/50 text-rose-200'
                : 'bg-sky-950/55 border-sky-500/50 text-sky-200'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 shrink-0" />
              Syzygy-Tablebase: {syzygyResult.label}
            </span>
            {sparringHintLevel >= 2 && syzygyResult.bestSan && (
              <span className="font-mono px-2 py-0.5 rounded bg-stone-950/80">
                Exakt: {syzygyResult.bestSan}
              </span>
            )}
          </div>
        )}

        {sparringHintLevel === 1 && !isStockfishTurn && (
          <div className="p-2.5 rounded-xl bg-amber-950/45 border border-amber-500/50 text-amber-100 text-xs font-semibold">
            💡 Tipp Stufe 1: Die richtige Figur ist gelb markiert – finde selbst das beste Zielfeld! (Nochmal auf „Tipp“ klicken für den vollen Pfeil.)
          </div>
        )}

        {sparringHintLevel >= 2 && !isStockfishTurn && (
          <div className="p-3 rounded-xl bg-cyan-950/50 border border-cyan-500/50 text-cyan-100 flex items-center justify-between gap-2">
            <div>
              <div className="font-bold text-cyan-300">
                Tipp Stufe 2 • Bester Zug (türkiser Pfeil):
              </div>
              <div className="text-[11px] text-cyan-200/80">
                {engineEval?.source || 'Stockfish'} • Eval:{' '}
                {engineEval?.evalText || '+0.0'}
              </div>
            </div>
            <span className="px-3 py-1 rounded-lg bg-cyan-500 text-stone-950 font-mono font-extrabold text-sm">
              {engineEval?.fen === fen && engineEval?.bestMove?.san
                ? engineEval.bestMove.san
                : moveHistory.length === 0 && currentSparring.hintMove
                ? currentSparring.hintMove
                : '…'}
            </span>
          </div>
        )}

        {/* Technik-Konzept (gut lesbar) */}
        <div className="p-3 rounded-xl bg-indigo-950/35 border border-indigo-500/35 text-stone-100 text-xs sm:text-sm leading-relaxed">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-bold text-indigo-300 text-xs flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Technik-Konzept
            </span>
            <span className="text-[11px] text-stone-400">
              Eigene Züge: <strong className="text-stone-200">{userMovesCount}</strong>
              {currentSparring.goalType === 'draw'
                ? ` / ${currentSparring.targetMoves}`
                : ''}
            </span>
          </div>
          <p>{currentSparring.concept}</p>
        </div>
      </div>

      {/* Kompakte Gegner-Steuerung */}
      <div className="p-3 rounded-xl bg-stone-950/80 border border-stone-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-stone-900 p-1 rounded-lg border border-stone-800 text-[11px]">
          <button
            onClick={() => setSparringAutoOpponent(true)}
            className={`px-2.5 py-1 rounded-md font-bold transition cursor-pointer ${
              sparringAutoOpponent
                ? 'bg-emerald-600 text-white'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Auto-Gegner
          </button>
          <button
            onClick={() => setSparringAutoOpponent(false)}
            className={`px-2.5 py-1 rounded-md font-bold transition cursor-pointer ${
              !sparringAutoOpponent
                ? 'bg-orange-500 text-stone-950'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Beide Seiten
          </button>
        </div>

        {sparringAutoOpponent && (
          <div className="flex items-center gap-1 text-[11px]">
            {[
              { id: 'club', label: '1600' },
              { id: 'turnier', label: '1900' },
              { id: 'tricky', label: 'Fallen' },
              { id: 'max', label: 'Max' }
            ].map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setSparringDifficulty(lvl.id)}
                className={`px-2.5 py-1 rounded-lg font-bold transition cursor-pointer ${
                  sparringDifficulty === lvl.id
                    ? 'bg-amber-500 text-stone-950'
                    : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-2.5 rounded-xl bg-stone-950/75 border border-stone-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-amber-400 mr-0.5" />
          {[{ id: 'off', label: 'Uhr: Aus' }, { id: '3+2', label: '3+2' }, { id: '5+0', label: '5+0' }, { id: '1+1', label: '1+1' }].map((c) => (
            <button key={c.id} onClick={() => setSparringClockPreset && setSparringClockPreset(c.id)} className={`px-2 py-1 rounded-md font-bold cursor-pointer ${sparringClockPreset === c.id ? 'bg-amber-500 text-stone-950' : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'}`}>
              {c.label}
            </button>
          ))}
        </div>
        {onStartSparringExam && !sparringExam?.active && (
          <button onClick={onStartSparringExam} className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-200 font-bold flex items-center gap-1 cursor-pointer">
            <Award className="w-3.5 h-3.5 text-amber-400" /> 5er-Prüfung starten
          </button>
        )}
      </div>

      {/* Gruppen-Filter + Einklappbare Aufgaben-Liste */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'Alle', label: 'Alle' },
              { id: 'Pflicht-Gewinne', label: 'Pflicht' },
              { id: 'Praxis-Verwertung', label: 'Praxis' },
              { id: 'Mittelspiel-Verwertung', label: 'Mittelspiel' },
              { id: 'Remis-Rettung', label: 'Remis' }
            ].map((grp) => (
              <button
                key={grp.id}
                onClick={() => setSparringGroup(grp.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                  sparringGroup === grp.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
                }`}
              >
                {grp.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setListOpen((o) => !o)}
            className="shrink-0 px-2.5 py-1 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
          >
            <List className="w-3.5 h-3.5 text-emerald-400" />
            <span>Liste ({filteredSparrings.length})</span>
            {listOpen ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {ownGameEndgames && ownGameEndgames.length > 0 && onStartOwnGameSparring && (
          <div className="p-2.5 rounded-xl bg-cyan-950/25 border border-cyan-500/35 space-y-1.5">
            <div className="text-[11px] font-bold text-cyan-300">Aus deinen eigenen Partien ({ownGameEndgames.length} verpatzte Endspiele / Vorteile)</div>
            <div className="flex gap-1.5 overflow-x-auto pb-0.5">
              {ownGameEndgames.slice(0, 6).map((eg) => (
                <button key={eg.id} onClick={() => onStartOwnGameSparring(eg)} className="shrink-0 px-2.5 py-1.5 rounded-lg bg-stone-900 hover:bg-cyan-950/60 border border-cyan-700/40 text-left text-[11px] cursor-pointer">
                  <div className="font-bold text-stone-100">{eg.title}</div>
                  <div className="text-[10px] text-cyan-300">{eg.subtitle}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {listOpen && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
            {filteredSparrings.map((sp) => {
              const isSel = !customSparring && sp.id === currentSparring.id;
              const isDone = sparringDone.includes(sp.id);
              return (
                <button
                  key={sp.id}
                  onClick={() => {
                    setSelectedSparringId(sp.id);
                    setListOpen(false);
                  }}
                  className={`p-2.5 rounded-xl border text-left text-xs transition flex items-start justify-between gap-2 cursor-pointer ${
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
        )}

        {onLoadCustomFen && (
          <div className="pt-1 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {onOpenBoardEditor && (
                <button onClick={onOpenBoardEditor} className="px-3 py-2 rounded-xl bg-sky-950/50 hover:bg-sky-900/60 border border-sky-500/45 text-sky-200 font-bold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer">
                  <Grid className="w-3.5 h-3.5 text-sky-400" />
                  <span>Brett-Editor</span>
                </button>
              )}
              <button onClick={() => { setFenOpen((o) => !o); setFenError(''); }} className="px-3 py-2 rounded-xl bg-stone-950 hover:bg-stone-900 border border-stone-800 text-stone-300 font-bold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer">
                <PlusCircle className="w-3.5 h-3.5 text-sky-400" />
                <span>{fenOpen ? 'FEN schließen' : 'FEN einfügen'}</span>
              </button>
            </div>

            {fenOpen && (
              <div className="mt-2 p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
                <input
                  type="text"
                  value={fenInput}
                  onChange={(e) => setFenInput(e.target.value)}
                  placeholder="FEN einfügen (z. B. 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1)"
                  className="w-full rounded-lg bg-stone-900 border border-stone-700 px-2.5 py-1.5 font-mono text-[11px] text-stone-100"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[11px]">
                    <span className="text-stone-400">Ich spiele:</span>
                    <button
                      onClick={() => setFenSide('white')}
                      className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                        fenSide === 'white' ? 'bg-stone-100 text-stone-950' : 'bg-stone-800 text-stone-300'
                      }`}
                    >
                      Weiß
                    </button>
                    <button
                      onClick={() => setFenSide('black')}
                      className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                        fenSide === 'black' ? 'bg-stone-600 text-white' : 'bg-stone-800 text-stone-300'
                      }`}
                    >
                      Schwarz
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      const err = onLoadCustomFen(fenInput.trim(), fenSide);
                      if (err) {
                        setFenError(err);
                      } else {
                        setFenError('');
                        setFenInput('');
                        setFenOpen(false);
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] cursor-pointer"
                  >
                    Stellung laden
                  </button>
                </div>
                {fenError && (
                  <div className="text-[11px] text-rose-300 font-semibold">{fenError}</div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

SparringPanel.displayName = 'SparringPanel';
export default SparringPanel;
