import React, { memo, useState } from 'react';
import {
  Timer,
  Flame,
  CheckCircle2,
  Target,
  HelpCircle,
  Clock,
  Compass,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Eye,
  Brain,
  Play,
  Scale,
  Globe
} from 'lucide-react';

const QuizPanel = memo(function QuizPanel({
  woodpecker,
  wpElapsedSec,
  totalQuizCount,
  startWoodpeckerCycle,
  formatTime,
  eloFilter,
  setEloFilter,
  quizFilter,
  setQuizFilter,
  quizStreak,
  filteredQuizzes,
  currentQuiz,
  setSelectedQuizId,
  quizSrs,
  isQuizDue,
  quizPhase,
  showPlanHint,
  setShowPlanHint,
  chosenOptionId,
  handleQuizOptionClick,
  setShowQuizHint,
  onOpenOpeningPack,
  quizSubMode,
  setQuizSubMode,
  candidateMode,
  setCandidateMode,
  candidateSquares,
  onClearCandidates,
  vizDrills,
  vizIndex,
  setVizIndex,
  vizAnswered,
  onVizAnswer,
  onPlayVizSequence,
  onStartMiniWoodpecker,
  evalDrills,
  evalIndex,
  setEvalIndex,
  evalAnswered,
  onEvalAnswer,
  woodpeckerHistory,
  lichessPuzzle,
  lichessLoading,
  lichessErr,
  onLoadLichessDaily,
  onCloseLichessDaily
}) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const srsInfo = quizSrs[currentQuiz.id];

  const curIdx = filteredQuizzes.findIndex((q) => q.id === currentQuiz.id);

  const goNextQuiz = () => {
    if (filteredQuizzes.length === 0) return;
    // Im aktiven Woodpecker-Zyklus gezielt zur nächsten noch ungelösten Aufgabe springen!
    if (woodpecker.active) {
      const unsolved = filteredQuizzes.find(
        (q) => q.id !== currentQuiz.id && !woodpecker.solvedIds.includes(q.id)
      );
      if (unsolved) {
        setSelectedQuizId(unsolved.id);
        return;
      }
    }
    const base = curIdx >= 0 ? curIdx : 0;
    const next = filteredQuizzes[(base + 1) % filteredQuizzes.length];
    if (next) setSelectedQuizId(next.id);
  };

  const goPrevQuiz = () => {
    if (filteredQuizzes.length === 0) return;
    const base = curIdx >= 0 ? curIdx : 0;
    const prev =
      filteredQuizzes[(base - 1 + filteredQuizzes.length) % filteredQuizzes.length];
    if (prev) setSelectedQuizId(prev.id);
  };

  const currentViz = vizDrills && vizDrills.length > 0 ? vizDrills[vizIndex % vizDrills.length] : null;

  return (
    <div className="salon-card rounded-2xl p-4 sm:p-5 space-y-3.5 text-xs">
      {setQuizSubMode && (
        <div className="grid grid-cols-3 gap-1.5 border-b border-stone-800 pb-3">
          <button onClick={() => setQuizSubMode('plan')} className={`py-2 px-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition ${quizSubMode === 'plan' ? 'bg-amber-500 text-stone-950 shadow' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'}`}>
            <Brain className="w-3.5 h-3.5" /> Plan-Quiz ({totalQuizCount})
          </button>
          <button onClick={() => setQuizSubMode('viz')} className={`py-2 px-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition ${quizSubMode === 'viz' ? 'bg-indigo-600 text-white shadow' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'}`}>
            <Eye className="w-3.5 h-3.5" /> Kopf ({vizDrills?.length || 0})
          </button>
          <button onClick={() => setQuizSubMode('eval')} className={`py-2 px-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition ${quizSubMode === 'eval' ? 'bg-emerald-600 text-white shadow' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'}`}>
            <Scale className="w-3.5 h-3.5" /> Schätzer ({evalDrills?.length || 0})
          </button>
        </div>
      )}

      {quizSubMode === 'eval' && evalDrills?.length > 0 ? (
        (() => {
          const curEval = evalDrills[evalIndex % evalDrills.length];
          const choices = [
            { id: 'w_win', label: '++ Klar Weiß (> +2.0)' },
            { id: 'w_edge', label: '+ Leicht Weiß (+0.7..+1.9)' },
            { id: 'eq', label: '= Ausgeglichen (-0.6..+0.6)' },
            { id: 'b_edge', label: '- Leicht Schwarz (-0.7..-1.9)' },
            { id: 'b_win', label: '-- Klar Schwarz (< -2.0)' }
          ];
          return (
            <div className="p-4 rounded-xl bg-stone-950 border border-emerald-500/40 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Stellungs-Schätzer #{(evalIndex % evalDrills.length) + 1} / {evalDrills.length}</span>
                <div className="flex items-center gap-1">
                  <button onClick={() => setEvalIndex((i) => (i - 1 + evalDrills.length) % evalDrills.length)} className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 cursor-pointer"><ChevronLeft className="w-4 h-4" /></button>
                  <button onClick={() => setEvalIndex((i) => (i + 1) % evalDrills.length)} className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 cursor-pointer"><ChevronRight className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="text-sm font-extrabold text-white">{curEval.title}</div>
              <p className="text-xs text-stone-400">Wie schätzt du diese Stellung objektiv OHNE Engine ein?</p>
              <div className="space-y-1.5">
                {choices.map((ch) => {
                  const picked = evalAnswered === ch.id;
                  const isRight = curEval.answer === ch.id;
                  let cls = 'bg-stone-900 border-stone-700 hover:border-emerald-400 text-stone-100';
                  if (evalAnswered) cls = isRight ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200' : picked ? 'bg-rose-950/60 border-rose-500 text-rose-200' : 'bg-stone-900/50 border-stone-800 text-stone-500';
                  return (
                    <button key={ch.id} disabled={Boolean(evalAnswered)} onClick={() => onEvalAnswer && onEvalAnswer(curEval, ch.id)} className={`w-full text-left px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer disabled:cursor-default transition ${cls}`}>
                      {ch.label}
                    </button>
                  );
                })}
              </div>
              {evalAnswered && (
                <div className="p-3 rounded-xl bg-stone-900 border border-stone-700 space-y-2">
                  <div className="font-mono font-extrabold text-amber-300 text-xs">Objektive Bewertung: {curEval.trueEval}</div>
                  <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">{curEval.explanation}</p>
                  <div className="flex justify-end">
                    <button onClick={() => setEvalIndex((i) => (i + 1) % evalDrills.length)} className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold cursor-pointer">Nächste Stellung →</button>
                  </div>
                </div>
              )}
            </div>
          );
        })()
      ) : quizSubMode === 'viz' && currentViz ? (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-stone-950 border border-indigo-500/40 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">
                Kopf-Rechnen #{(vizIndex % vizDrills.length) + 1} / {vizDrills.length} • {currentViz.rating}
              </span>
              <div className="flex items-center gap-1">
                <button onClick={() => setVizIndex((i) => (i - 1 + vizDrills.length) % vizDrills.length)} className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 cursor-pointer"><ChevronLeft className="w-4 h-4" /></button>
                <button onClick={() => setVizIndex((i) => (i + 1) % vizDrills.length)} className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 cursor-pointer"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="text-sm font-extrabold text-white">{currentViz.title}</div>
            <div className="p-3 rounded-xl bg-indigo-950/50 border border-indigo-500/45 space-y-1">
              <div className="text-[11px] text-indigo-300 font-bold uppercase tracking-wider">Berechne diese Zugfolge im Kopf (ohne Figuren zu ziehen):</div>
              <div className="font-mono text-sm sm:text-base font-extrabold text-amber-300">{currentViz.sequenceLabel}</div>
            </div>
            <p className="text-sm font-bold text-stone-100">{currentViz.question}</p>
            <div className="space-y-2">
              {currentViz.options.map((opt) => {
                const picked = vizAnswered === opt.id;
                let cls = 'bg-stone-900 border-stone-700 hover:border-indigo-400 text-stone-100';
                if (vizAnswered) {
                  cls = opt.correct ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200' : picked ? 'bg-rose-950/60 border-rose-500 text-rose-200' : 'bg-stone-900/60 border-stone-800 text-stone-400';
                }
                return (
                  <button key={opt.id} disabled={Boolean(vizAnswered)} onClick={() => onVizAnswer && onVizAnswer(opt)} className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer disabled:cursor-default transition ${cls}`}>
                    <strong className="uppercase mr-1.5">{opt.id})</strong>{opt.text}
                  </button>
                );
              })}
            </div>
            {vizAnswered && (
              <div className="p-3 rounded-xl bg-stone-900 border border-stone-700 space-y-2.5">
                <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">{currentViz.explanation}</p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {onPlayVizSequence && (
                    <button onClick={() => onPlayVizSequence(currentViz)} className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-1.5 cursor-pointer">
                      <Play className="w-3.5 h-3.5" /> Endstellung auf Brett zeigen
                    </button>
                  )}
                  <button onClick={() => setVizIndex((i) => (i + 1) % vizDrills.length)} className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold cursor-pointer">
                    Nächste Visualisierung →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
      <>
      {/* Kompakte Kopfzeile: Woodpecker + Streak + Vor/Zurück */}
      <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/35 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-amber-400 shrink-0" />
          <div>
            <div className="font-bold text-amber-200 leading-tight">
              Woodpecker #{woodpecker.cycle} ({woodpecker.solvedIds.length}/{totalQuizCount})
            </div>
            <div className="text-[11px] text-stone-400">
              {woodpecker.active ? `Zeit: ${formatTime(wpElapsedSec)}` : 'Inaktiv'}
              {woodpecker.bestTimeSec !== null &&
                ` • Best: ${formatTime(woodpecker.bestTimeSec)}`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded-lg bg-stone-900 border border-stone-800 font-bold text-amber-300 flex items-center gap-1">
            <Flame className="w-3.5 h-3.5" /> {quizStreak}
          </span>
          {onStartMiniWoodpecker && (
            <button onClick={onStartMiniWoodpecker} className="px-2 py-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-900 border border-rose-600/50 text-rose-200 font-bold cursor-pointer">
              Fehler-Fokus
            </button>
          )}
          <button
            onClick={() => startWoodpeckerCycle(woodpecker.solvedIds.length >= totalQuizCount)}
            className="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold cursor-pointer"
          >
            {woodpecker.active
              ? 'Neu starten'
              : woodpecker.solvedIds.length >= totalQuizCount
              ? `Zyklus #${woodpecker.cycle + 1}`
              : 'Starten'}
          </button>
        </div>
      </div>

      {(woodpeckerHistory?.length > 0 || onLoadLichessDaily) && (
        <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            {woodpeckerHistory?.length > 0 ? (
              <>
                <span className="text-stone-400 font-bold">Zyklen:</span>
                {woodpeckerHistory.slice(-4).map((h, i) => (
                  <span key={i} className="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-700 font-mono text-amber-300">
                    #{h.cycle}: {Math.floor((h.sec || 0) / 60)}:{String((h.sec || 0) % 60).padStart(2, '0')}
                  </span>
                ))}
              </>
            ) : (
              <span className="text-stone-500">Woodpecker-Historie startet nach Zyklus #1</span>
            )}
          </div>
          {onLoadLichessDaily && (
            <button onClick={lichessPuzzle ? onCloseLichessDaily : onLoadLichessDaily} disabled={lichessLoading} className="px-2.5 py-1 rounded-lg bg-sky-950/60 hover:bg-sky-900 border border-sky-500/45 text-sky-200 font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50">
              <Globe className="w-3.5 h-3.5" /> {lichessLoading ? 'Lädt…' : lichessPuzzle ? 'Lichess-Puzzle schließen' : 'Lichess-Tagespuzzle'}
            </button>
          )}
        </div>
      )}
      {lichessErr && <div className="p-2 rounded-lg bg-rose-950/50 border border-rose-500/40 text-rose-200 text-[11px]">{lichessErr}</div>}
      {lichessPuzzle && (
        <div className="p-3.5 rounded-xl bg-sky-950/40 border border-sky-400/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-sky-200">Lichess-Tagespuzzle ({lichessPuzzle.rating} Elo)</span>
            <span className="text-[11px] text-sky-300 font-bold">{lichessPuzzle.side === 'white' ? '⬜ Weiß am Zug' : '⬛ Schwarz am Zug'}</span>
          </div>
          <p className="text-xs text-sky-100">
            Ziehe die Lösung direkt auf dem Brett! (Schritt {lichessPuzzle.step || 0}/{lichessPuzzle.solution.length})
            {lichessPuzzle.themes?.length > 0 ? ` • Themen: ${lichessPuzzle.themes.join(', ')}` : ''}
          </p>
        </div>
      )}

      {/* AKTIVE AUFGABE DIREKT IM BLICKFELD (keine scrollende Wand davor!) */}
      <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-bold">
              {quizPhase === 'plan'
                ? '1/2: Plan wählen'
                : quizPhase === 'move'
                ? '2/2: Zug spielen!'
                : '✓ Gemeistert'}
            </span>
            <span className="text-stone-400 font-semibold">
              {currentQuiz.side === 'white' ? '⬜ Weiß' : '⬛ Schwarz'}
            </span>
            {srsInfo?.box > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-800 text-stone-300 text-[10px] flex items-center gap-1">
                <Clock className="w-3 h-3 text-emerald-400" />
                Box {srsInfo.box}/4
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            {quizPhase === 'plan' && (
              <button
                onClick={() => setShowPlanHint((s) => !s)}
                className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition cursor-pointer ${
                  showPlanHint
                    ? 'bg-amber-500 text-stone-950'
                    : 'bg-stone-800 hover:bg-stone-700 text-amber-300 border border-amber-500/30'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showPlanHint ? 'Tipp: AN' : 'Felder-Tipp'}
              </button>
            )}
            <button
              onClick={goPrevQuiz}
              className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 cursor-pointer"
              title="Vorherige Aufgabe"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={goNextQuiz}
              className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 cursor-pointer"
              title="Nächste Aufgabe"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm sm:text-[15px] font-bold text-white leading-snug flex-1">{currentQuiz.question}</p>
          {setCandidateMode && quizPhase === 'plan' && (
            <button onClick={() => setCandidateMode((c) => !c)} className={`px-2 py-1 rounded-lg text-[10px] font-bold border cursor-pointer shrink-0 ${candidateMode ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-stone-900 border-stone-700 text-stone-400 hover:text-stone-200'}`}>
              {candidateMode ? 'Kandidaten-Pflicht: AN' : 'Kandidaten-Modus'}
            </button>
          )}
        </div>

        {candidateMode && quizPhase === 'plan' && (candidateSquares?.length || 0) < 2 ? (
          <div className="p-3.5 rounded-xl bg-indigo-950/45 border border-indigo-500/50 text-indigo-100 space-y-2">
            <div className="font-bold text-indigo-300">Kotow-Kandidaten-Check ({candidateSquares?.length || 0} / 2 markiert)</div>
            <p className="text-xs text-indigo-200/90">Tippe zuerst <strong>2 Zielfelder</strong> auf dem Schachbrett an – danach werden die A/B/C-Pläne freigeschaltet!</p>
            {candidateSquares?.length > 0 && (
              <div className="flex items-center justify-between">
                <span className="font-mono text-amber-300">Markiert: {candidateSquares.join(', ')}</span>
                <button onClick={onClearCandidates} className="text-[11px] text-stone-400 hover:text-white underline cursor-pointer">Zurücksetzen</button>
              </div>
            )}
          </div>
        ) : (
        <div className="space-y-2">
          {currentQuiz.options.map((opt) => {
            const isPicked = chosenOptionId === opt.id;
            let cls =
              'bg-stone-900 border-stone-700 hover:border-amber-400 text-stone-100';
            if (quizPhase === 'done') {
              cls = opt.correct
                ? 'bg-emerald-950/60 border-emerald-500 text-emerald-100'
                : 'bg-stone-900/70 border-stone-800 text-stone-300';
            } else if (isPicked && opt.correct) {
              cls = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
            } else if (isPicked && !opt.correct) {
              cls = 'bg-rose-950/60 border-rose-500 text-rose-200';
            }
            return (
              <button
                key={opt.id}
                onClick={() => handleQuizOptionClick(opt)}
                disabled={quizPhase !== 'plan'}
                className={`w-full text-left p-3 sm:p-3.5 rounded-xl border transition space-y-1.5 text-xs sm:text-sm leading-relaxed cursor-pointer disabled:cursor-default ${cls}`}
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 mr-1.5">
                    {showPlanHint && quizPhase === 'plan' && (
                      <span
                        className={`inline-block w-2.5 h-2.5 rounded-full ${
                          opt.id === 'a'
                            ? 'bg-blue-500'
                            : opt.id === 'b'
                            ? 'bg-orange-500'
                            : 'bg-purple-500'
                        }`}
                      />
                    )}
                    <strong className="uppercase">{opt.id})</strong>
                  </span>
                  {opt.text}
                </div>
                {quizPhase === 'done' && (
                  <div
                    className={`text-xs pt-1.5 border-t border-stone-800/80 ${
                      opt.correct ? 'text-emerald-300' : 'text-stone-400'
                    }`}
                  >
                    {opt.correct ? '✓ Richtig: ' : '✗ Warum schlechter: '}
                    {opt.feedback}
                  </div>
                )}
              </button>
            );
          })}
        </div>
        )}

        {quizPhase === 'move' && (
          <div className="flex items-center justify-between pt-2 border-t border-stone-800">
            <span className="text-emerald-300 font-bold text-xs sm:text-sm">
              Spiele jetzt den Schlüsselzug auf dem Brett!
            </span>
            <button
              onClick={() => setShowQuizHint(true)}
              className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold cursor-pointer"
            >
              Tipp (Pfeil)
            </button>
          </div>
        )}

        {quizPhase === 'done' && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-800">
            {currentQuiz.relatedOpeningPackId && onOpenOpeningPack ? (
              <button
                onClick={() => onOpenOpeningPack(currentQuiz.relatedOpeningPackId)}
                className="px-3 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-200 font-bold flex items-center gap-1.5 cursor-pointer transition"
              >
                <Compass className="w-3.5 h-3.5 text-sky-400" />
                Eröffnung: {currentQuiz.relatedOpeningLabel || 'Repertoire'} →
              </button>
            ) : (
              <span />
            )}
            <button
              onClick={goNextQuiz}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold cursor-pointer"
            >
              Nächste Aufgabe →
            </button>
          </div>
        )}
      </div>

      {/* Einklappbare Filter & Aufgaben-Liste */}
      <div className="space-y-2.5">
        <button
          onClick={() => setFiltersOpen((o) => !o)}
          className="w-full px-3 py-2 rounded-xl bg-stone-950 hover:bg-stone-900 border border-stone-800 text-stone-200 font-bold flex items-center justify-between gap-2 cursor-pointer"
        >
          <span className="flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
            <span>
              Filter &amp; Aufgaben ({filteredQuizzes.length}) • {eloFilter} •{' '}
              {quizFilter}
            </span>
          </span>
          {filtersOpen ? (
            <ChevronUp className="w-4 h-4 text-stone-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-stone-400" />
          )}
        </button>

        {filtersOpen && (
          <div className="p-3 rounded-xl bg-stone-950/90 border border-stone-800 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'Alle', label: 'Alle Elo' },
                { id: '1500-1700', label: '1500–1700' },
                { id: '1700-1900', label: '1700–1900' },
                { id: '1900-2100', label: '1900–2100' }
              ].map((ep) => (
                <button
                  key={ep.id}
                  onClick={() => setEloFilter(ep.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    eloFilter === ep.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-stone-900 border border-stone-800 text-stone-300'
                  }`}
                >
                  {ep.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                'Alle',
                'Fällig (SRS)',
                'Plan & Struktur',
                'Prophylaxe & Dynamik',
                'Manöver & Opfer',
                'Abtausch & Transformation'
              ].map((f) => (
                <button
                  key={f}
                  onClick={() => setQuizFilter(f)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${
                    quizFilter === f
                      ? 'bg-amber-500 text-stone-950 font-bold'
                      : 'bg-stone-800 text-stone-300'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
              {filteredQuizzes.map((q) => {
                const isSel = q.id === currentQuiz.id;
                const rec = quizSrs[q.id];
                const due = isQuizDue(q.id);
                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setSelectedQuizId(q.id);
                      setFiltersOpen(false);
                    }}
                    className={`p-2 rounded-xl border text-left text-xs flex items-start justify-between gap-2 cursor-pointer ${
                      isSel
                        ? 'bg-amber-950/40 border-amber-500 text-white'
                        : 'bg-stone-900/70 border-stone-800 text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <span className="font-semibold line-clamp-1">
                      {q.side === 'white' ? '⬜' : '⬛'} {q.title}
                    </span>
                    {rec?.box >= 2 && !due ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : rec?.status === 'review' ? (
                      <Target className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
      </>
      )}
    </div>
  );
});

QuizPanel.displayName = 'QuizPanel';
export default QuizPanel;
