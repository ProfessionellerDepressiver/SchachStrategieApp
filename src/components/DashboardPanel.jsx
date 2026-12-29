import React from 'react';
import {
  Target,
  Swords,
  Brain,
  Zap,
  Search,
  CheckCircle2,
  Flame,
  Timer,
  TrendingUp
} from 'lucide-react';

export default function DashboardPanel({
  sparringDoneCount,
  sparringTotal,
  dueQuizCount,
  masteredQuizCount,
  quizTotal,
  woodpecker,
  bpScore,
  gameArchive,
  onNavigate
}) {
  // Aggregierte Phasen-Patzer-Statistik aus allen archivierten Partien
  const phaseTotals = gameArchive.reduce(
    (acc, g) => {
      acc.opening += g.phaseBlunders?.opening || 0;
      acc.midgame += g.phaseBlunders?.midgame || 0;
      acc.endgame += g.phaseBlunders?.endgame || 0;
      return acc;
    },
    { opening: 0, midgame: 0, endgame: 0 }
  );
  const totalPhaseErrs =
    phaseTotals.opening + phaseTotals.midgame + phaseTotals.endgame;

  const dailyGoals = [
    {
      title: 'Fällige Plan-Quizzes (SRS)',
      status:
        dueQuizCount === 0
          ? 'Alle erledigt!'
          : `${dueQuizCount} Aufgaben heute fällig`,
      done: dueQuizCount === 0,
      actionLabel: 'Quiz starten',
      onClick: () => onNavigate('quiz')
    },
    {
      title: '1 Endspiel-Sparring meistern',
      status: `${sparringDoneCount} / ${sparringTotal} gemeistert`,
      done: sparringDoneCount > 0,
      actionLabel: 'Ins Sparring',
      onClick: () => onNavigate('sparring')
    },
    {
      title: '5 Blunder-Preventer Reflex-Drills',
      status: `${bpScore.right} / ${bpScore.total} heute gelöst`,
      done: bpScore.total >= 5,
      actionLabel: 'Blitz-Drills',
      onClick: () => onNavigate('drills')
    }
  ];

  return (
    <div className="salon-card rounded-2xl p-5 space-y-5 text-xs">
      <div>
        <h2 className="text-lg font-extrabold text-amber-100 flex items-center gap-2">
          <Target className="w-5 h-5 text-amber-400" />
          Heute trainieren • Tages-Dashboard
        </h2>
        <p className="text-stone-400 mt-0.5">
          Strukturiertes Active-Recall-Training für den Sprung von 1500 auf 2000+ Elo.
        </p>
      </div>

      {/* 3 Tagesziele */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
          Deine 3 Tagesziele
        </div>
        {dailyGoals.map((goal, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-stone-950/85 border border-stone-800 flex items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className={`w-4 h-4 mt-0.5 shrink-0 ${
                  goal.done ? 'text-emerald-400' : 'text-stone-600'
                }`}
              />
              <div>
                <div className="font-bold text-stone-100 text-sm">
                  {goal.title}
                </div>
                <div className="text-stone-400">{goal.status}</div>
              </div>
            </div>
            <button
              onClick={goal.onClick}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold shrink-0 transition"
            >
              {goal.actionLabel}
            </button>
          </div>
        ))}
      </div>

      {/* Fortschritts-Kacheln */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
          <div className="text-stone-400 flex items-center gap-1">
            <Swords className="w-3.5 h-3.5 text-emerald-400" />
            Sparring
          </div>
          <div className="text-base font-extrabold text-emerald-300">
            {sparringDoneCount} / {sparringTotal}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
          <div className="text-stone-400 flex items-center gap-1">
            <Brain className="w-3.5 h-3.5 text-amber-400" />
            Quiz gemeistert
          </div>
          <div className="text-base font-extrabold text-amber-300">
            {masteredQuizCount} / {quizTotal}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1 col-span-2 sm:col-span-1">
          <div className="text-stone-400 flex items-center gap-1">
            <Timer className="w-3.5 h-3.5 text-cyan-400" />
            Woodpecker
          </div>
          <div className="text-base font-extrabold text-cyan-300">
            Zyklus #{woodpecker.cycle}
          </div>
        </div>
      </div>

      {/* Fehler-Muster aus eigenen Partien */}
      <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="font-bold text-cyan-300 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4" />
            Dein Fehler-Muster ({gameArchive.length} analysierte Partien)
          </div>
          <button
            onClick={() => onNavigate('pgn')}
            className="text-cyan-400 hover:underline font-semibold"
          >
            Partie importieren →
          </button>
        </div>

        {totalPhaseErrs === 0 ? (
          <p className="text-stone-400">
            Importiere deine letzten Chess.com- oder Lichess-Partien per Benutzername, um zu sehen, in welcher Partiephase du die meisten Elo verlierst.
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { label: 'Eröffnung', val: phaseTotals.opening, col: 'text-sky-300' },
              { label: 'Mittelspiel', val: phaseTotals.midgame, col: 'text-amber-300' },
              { label: 'Endspiel', val: phaseTotals.endgame, col: 'text-rose-400' }
            ].map((p) => (
              <div
                key={p.label}
                className="p-2 rounded-lg bg-stone-900 border border-stone-800"
              >
                <div className="text-stone-400 text-[11px]">{p.label}</div>
                <div className={`text-sm font-extrabold ${p.col}`}>
                  {p.val} Fehler
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
