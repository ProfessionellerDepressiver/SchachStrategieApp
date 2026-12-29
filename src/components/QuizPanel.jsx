import React, { memo } from 'react';
import {
  Timer,
  Flame,
  CheckCircle2,
  Target,
  HelpCircle,
  Clock,
  Compass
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
  onOpenOpeningPack
}) {
  const srsInfo = quizSrs[currentQuiz.id];

  return (
    <div className="salon-card rounded-2xl p-5 space-y-4">
      {/* Woodpecker Zyklus-Leiste */}
      <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/35 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-amber-400" />
          <div>
            <div className="font-bold text-amber-300">
              Woodpecker-Zyklus #{woodpecker.cycle} (
              {woodpecker.solvedIds.length}/{totalQuizCount})
            </div>
            <div className="text-[11px] text-stone-400">
              Zeit: <strong>{formatTime(wpElapsedSec)}</strong>
              {woodpecker.bestTimeSec !== null &&
                ` • Bestzeit: ${formatTime(woodpecker.bestTimeSec)}`}
            </div>
          </div>
        </div>
        <button
          onClick={() =>
            startWoodpeckerCycle(woodpecker.solvedIds.length >= totalQuizCount)
          }
          className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold"
        >
          {woodpecker.active
            ? 'Zyklus neu starten'
            : woodpecker.solvedIds.length >= totalQuizCount
            ? `Zyklus #${woodpecker.cycle + 1} starten →`
            : 'Woodpecker starten'}
        </button>
      </div>

      {/* 3 Elo-Pakete */}
      <div className="flex flex-wrap items-center justify-between gap-2">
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
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                eloFilter === ep.id
                  ? 'bg-emerald-600 text-white'
                  : 'bg-stone-900 border border-stone-800 text-stone-300'
              }`}
            >
              {ep.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-bold text-amber-300 flex items-center gap-1">
          <Flame className="w-3.5 h-3.5" /> {quizStreak}
        </span>
      </div>

      {/* Themen- & SRS-Filter */}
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
            className={`px-2 py-1 rounded-lg text-[11px] font-medium ${
              quizFilter === f
                ? 'bg-amber-500 text-stone-950 font-bold'
                : 'bg-stone-800 text-stone-300'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Aufgaben-Liste */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-36 overflow-y-auto pr-1">
        {filteredQuizzes.map((q) => {
          const isSel = q.id === currentQuiz.id;
          const rec = quizSrs[q.id];
          const due = isQuizDue(q.id);
          return (
            <button
              key={q.id}
              onClick={() => setSelectedQuizId(q.id)}
              className={`p-2 rounded-xl border text-left text-xs flex items-start justify-between gap-2 ${
                isSel
                  ? 'bg-amber-950/40 border-amber-500 text-white'
                  : 'bg-stone-950/70 border-stone-800 text-stone-300'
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

      {/* Aktive Aufgabe */}
      <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-bold">
              {quizPhase === 'plan'
                ? 'Schritt 1/2: Plan wählen'
                : quizPhase === 'move'
                ? 'Schritt 2/2: Schlüsselzug spielen!'
                : 'Gemeistert!'}
            </span>
            {srsInfo?.box > 0 && (
              <span className="px-2 py-0.5 rounded bg-stone-800 text-stone-300 text-[10px] flex items-center gap-1">
                <Clock className="w-3 h-3 text-emerald-400" />
                SRS-Box {srsInfo.box}/4
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {quizPhase === 'plan' && (
              <button
                onClick={() => setShowPlanHint((s) => !s)}
                className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition ${
                  showPlanHint
                    ? 'bg-amber-500 text-stone-950'
                    : 'bg-stone-800 hover:bg-stone-700 text-amber-300 border border-amber-500/30'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showPlanHint ? 'Brett-Tipp: AN' : 'Tipp (Felder markieren)'}
              </button>
            )}
            <span className="text-stone-400">
              <strong>{currentQuiz.side === 'white' ? 'Weiß' : 'Schwarz'}</strong>
            </span>
          </div>
        </div>

        <p className="text-sm font-bold text-white">{currentQuiz.question}</p>

        <div className="space-y-2">
          {currentQuiz.options.map((opt) => {
            const isPicked = chosenOptionId === opt.id;
            let cls =
              'bg-stone-900 border-stone-700 hover:border-amber-400 text-stone-200';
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
                className={`w-full text-left p-3 rounded-xl border transition space-y-1 ${cls}`}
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
                {/* Nach dem Lösen: Erklärung für ALLE 3 Optionen anzeigen! */}
                {quizPhase === 'done' && (
                  <div
                    className={`text-[11px] pt-1 border-t border-stone-800/80 ${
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

        {quizPhase === 'move' && (
          <div className="flex items-center justify-between pt-2 border-t border-stone-800">
            <span className="text-emerald-300 font-semibold">
              Spiele jetzt den Schlüsselzug auf dem Brett!
            </span>
            <button
              onClick={() => setShowQuizHint(true)}
              className="px-2.5 py-1 rounded-lg bg-stone-800 text-amber-300 font-medium"
            >
              Tipp (Pfeil)
            </button>
          </div>
        )}

        {quizPhase === 'done' && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {currentQuiz.relatedOpeningPackId && onOpenOpeningPack ? (
              <button
                onClick={() => onOpenOpeningPack(currentQuiz.relatedOpeningPackId)}
                className="px-3 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-200 font-bold flex items-center gap-1.5 cursor-pointer transition"
              >
                <Compass className="w-3.5 h-3.5 text-sky-400" />
                Eröffnung üben: {currentQuiz.relatedOpeningLabel || 'Repertoire'} →
              </button>
            ) : (
              <span />
            )}
            <button
              onClick={() => {
                const idx = filteredQuizzes.findIndex(
                  (q) => q.id === currentQuiz.id
                );
                const next =
                  filteredQuizzes[(idx + 1) % filteredQuizzes.length];
                if (next) setSelectedQuizId(next.id);
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
            >
              Nächste Aufgabe →
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

QuizPanel.displayName = 'QuizPanel';
export default QuizPanel;
