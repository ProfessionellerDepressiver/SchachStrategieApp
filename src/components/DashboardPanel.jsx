import React, { useRef, memo, useMemo } from 'react';
import {
  Target,
  Swords,
  Brain,
  CheckCircle2,
  Timer,
  TrendingUp,
  Compass,
  Download,
  Upload,
  ShieldCheck,
  Flame,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import {
  getHeatmapDays,
  getActivityStreak,
  getDaysSinceLastBackup
} from '../utils/trainingHistory';

const DashboardPanel = memo(function DashboardPanel({
  sparringDoneCount,
  sparringTotal,
  dueQuizCount,
  masteredQuizCount,
  quizTotal,
  woodpecker,
  bpScore,
  gameArchive,
  openingStats,
  activityLog,
  onNavigate,
  onOpenOpeningPack,
  onOpenOpeningDrills,
  onExportBackup,
  onImportBackup,
  backupStatus
}) {
  const fileInputRef = useRef(null);

  const heatmapDays = useMemo(() => getHeatmapDays(activityLog || {}, 84), [activityLog]);
  const activeStreak = useMemo(() => getActivityStreak(activityLog || {}), [activityLog]);
  const daysSinceBackup = getDaysSinceLastBackup();

  const phaseTotals = gameArchive.reduce(
    (acc, g) => {
      acc.opening += g.phaseBlunders?.opening || 0;
      acc.midgame += g.phaseBlunders?.midgame || 0;
      acc.endgame += g.phaseBlunders?.endgame || 0;
      return acc;
    },
    { opening: 0, midgame: 0, endgame: 0 }
  );
  const totalPhaseErrs = phaseTotals.opening + phaseTotals.midgame + phaseTotals.endgame;

  const openingWeaknesses = Object.values(
    gameArchive.reduce((acc, g) => {
      const op = g.opening;
      if (!op || !op.name || op.name.includes('Unbekannte')) return acc;
      const errCount =
        (g.phaseBlunders?.opening || 0) +
        (g.phaseBlunders?.midgame || 0) +
        (g.phaseBlunders?.endgame || 0);
      const key = op.drillPackId || op.name;
      if (!acc[key]) {
        acc[key] = {
          key,
          eco: op.eco || '',
          name: op.name,
          drillPackId: op.drillPackId || null,
          games: 0,
          openingErrors: 0,
          totalErrors: 0
        };
      }
      acc[key].games += 1;
      acc[key].openingErrors += g.phaseBlunders?.opening || 0;
      acc[key].totalErrors += errCount;
      return acc;
    }, {})
  )
    .sort((a, b) => b.openingErrors - a.openingErrors || b.totalErrors - a.totalErrors)
    .slice(0, 3);

  const accTrend = useMemo(() => {
    return [...gameArchive]
      .slice(0, 12)
      .reverse()
      .map((g) => ({
        id: g.id,
        acc: g.userSide === 'black' ? g.blackAccuracy : g.whiteAccuracy,
        label: `${g.whiteName} vs. ${g.blackName}`
      }))
      .filter((x) => typeof x.acc === 'number');
  }, [gameArchive]);

  const coachSteps = [
    openingStats.errors > 0
      ? {
          title: `1. ${openingStats.errors} offene Eröffnungs-Fehler wiederholen`,
          btn: 'Fehler üben',
          onClick: () => (onOpenOpeningDrills ? onOpenOpeningDrills() : onNavigate('openings'))
        }
      : openingWeaknesses[0]?.drillPackId
      ? {
          title: `1. Schwachstelle aus Partien festigen: ${openingWeaknesses[0].name}`,
          btn: 'Repertoire üben',
          onClick: () => onOpenOpeningPack(openingWeaknesses[0].drillPackId)
        }
      : {
          title: '1. 5 Min. Eröffnungs-Abfrage (Repertoire auffrischen)',
          btn: 'Eröffnungen',
          onClick: () => onNavigate('openings')
        },
    dueQuizCount > 0
      ? {
          title: `2. ${dueQuizCount} fällige Plan-Quizzes im SRS lösen`,
          btn: 'Plan-Quiz',
          onClick: () => onNavigate('quiz')
        }
      : {
          title: '2. 5 Min. Blunder-Preventer / Koordinaten-Sprint',
          btn: 'Drills',
          onClick: () => onNavigate('drills')
        },
    phaseTotals.endgame > 0
      ? {
          title: `3. Endspiel-Technik schärfen (${phaseTotals.endgame} Endspiel-Patzer im Archiv)`,
          btn: 'Sparring',
          onClick: () => onNavigate('sparring')
        }
      : {
          title: '3. 1 Pflicht-Endspiel im Sparring sauber verwerten',
          btn: 'Sparring',
          onClick: () => onNavigate('sparring')
        }
  ];

  const handleFileSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onImportBackup(String(ev.target?.result || ''));
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="salon-card rounded-2xl p-5 space-y-5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold text-amber-100 flex items-center gap-2">
            <Target className="w-5 h-5 text-amber-400" />
            Heute trainieren • Auto-Coach
          </h2>
          <p className="text-stone-400 mt-0.5">
            Eröffnungen, Strategie, Endspiel-Sparring &amp; Partie-Analyse in einer App.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 font-extrabold flex items-center gap-1.5">
          <Flame className="w-4 h-4 text-amber-400" />
          {activeStreak} Tage Serie
        </span>
      </div>

      <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/35 via-stone-950 to-stone-950 border border-amber-700/40 space-y-2.5">
        <div className="font-extrabold text-amber-300 flex items-center gap-1.5 text-sm">
          <Sparkles className="w-4 h-4" />
          Deine 15-Minuten-Session heute (nach Schwächen)
        </div>
        <div className="space-y-2">
          {coachSteps.map((st, i) => (
            <div
              key={i}
              className="p-2.5 rounded-xl bg-stone-900/90 border border-stone-800 flex items-center justify-between gap-2"
            >
              <span className="font-semibold text-stone-100">{st.title}</span>
              <button
                onClick={st.onClick}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold shrink-0 cursor-pointer"
              >
                {st.btn} →
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
          <div className="text-stone-400 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-sky-400" /> Eröffnungen
          </div>
          <div className="text-base font-extrabold text-sky-300">{openingStats.mastered} OK</div>
        </div>
        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
          <div className="text-stone-400 flex items-center gap-1">
            <Swords className="w-3.5 h-3.5 text-emerald-400" /> Sparring
          </div>
          <div className="text-base font-extrabold text-emerald-300">{sparringDoneCount} / {sparringTotal}</div>
        </div>
        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
          <div className="text-stone-400 flex items-center gap-1">
            <Brain className="w-3.5 h-3.5 text-amber-400" /> Quiz
          </div>
          <div className="text-base font-extrabold text-amber-300">{masteredQuizCount} / {quizTotal}</div>
        </div>
        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
          <div className="text-stone-400 flex items-center gap-1">
            <Timer className="w-3.5 h-3.5 text-cyan-400" /> Woodpecker
          </div>
          <div className="text-base font-extrabold text-cyan-300">Zyklus #{woodpecker.cycle}</div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-bold text-stone-300 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Trainings-Aktivität (letzte 12 Wochen)
          </span>
          <span className="text-[10px] text-stone-500">
            Heute: {bpScore.total} Drills • {heatmapDays[heatmapDays.length - 1]?.count || 0} Aktionen
          </span>
        </div>
        <div className="grid grid-cols-14 sm:grid-cols-21 gap-1">
          {heatmapDays.map((d) => {
            const cls =
              d.count === 0
                ? 'bg-stone-900 border-stone-800'
                : d.count <= 2
                ? 'bg-emerald-950 border-emerald-800'
                : d.count <= 5
                ? 'bg-emerald-700 border-emerald-500'
                : 'bg-emerald-400 border-emerald-300';
            return <div key={d.key} title={`${d.key}: ${d.count} Trainings-Aktionen`} className={`h-3.5 rounded-[3px] border ${cls}`} />;
          })}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="font-bold text-cyan-300 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4" />
            Genauigkeit &amp; Fehler-Muster ({gameArchive.length} Partien)
          </div>
          <button onClick={() => onNavigate('pgn')} className="text-cyan-400 hover:underline font-semibold cursor-pointer">
            Partie importieren →
          </button>
        </div>

        {accTrend.length >= 2 && (
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>Genauigkeits-Trend (letzte {accTrend.length} Partien)</span>
              <span className="text-emerald-300 font-bold">
                Ø {Math.round(accTrend.reduce((s, x) => s + x.acc, 0) / accTrend.length)}%
              </span>
            </div>
            <div className="h-16 bg-stone-900/90 rounded-lg border border-stone-800 p-1">
              <svg viewBox="0 0 240 60" preserveAspectRatio="none" className="w-full h-full">
                <polyline
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.2"
                  points={accTrend
                    .map((pt, i) => {
                      const x = (i / Math.max(1, accTrend.length - 1)) * 232 + 4;
                      const y = 56 - (Math.max(20, Math.min(100, pt.acc)) - 20) * (50 / 80);
                      return `${x.toFixed(1)},${y.toFixed(1)}`;
                    })
                    .join(' ')}
                />
                {accTrend.map((pt, i) => {
                  const x = (i / Math.max(1, accTrend.length - 1)) * 232 + 4;
                  const y = 56 - (Math.max(20, Math.min(100, pt.acc)) - 20) * (50 / 80);
                  return (
                    <circle key={pt.id} cx={x} cy={y} r="3" fill="#f59e0b">
                      <title>{`${pt.label}: ${pt.acc}%`}</title>
                    </circle>
                  );
                })}
              </svg>
            </div>
          </div>
        )}

        {totalPhaseErrs === 0 ? (
          <p className="text-stone-400">
            Importiere deine letzten Chess.com- oder Lichess-Partien (auch als Batch!), um deine Genauigkeits-Kurve und Schwächen pro Partiephase zu sehen.
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { label: 'Eröffnung', val: phaseTotals.opening, col: 'text-sky-300' },
              { label: 'Mittelspiel', val: phaseTotals.midgame, col: 'text-amber-300' },
              { label: 'Endspiel', val: phaseTotals.endgame, col: 'text-rose-400' }
            ].map((p) => (
              <div key={p.label} className="p-2 rounded-lg bg-stone-900 border border-stone-800">
                <div className="text-stone-400 text-[11px]">{p.label}</div>
                <div className={`text-sm font-extrabold ${p.col}`}>{p.val} Fehler</div>
              </div>
            ))}
          </div>
        )}

        {openingWeaknesses.length > 0 && (
          <div className="pt-2.5 border-t border-stone-800 space-y-2">
            <div className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              Eröffnungen aus deinen Partien gezielt trainieren
            </div>
            <div className="space-y-1.5">
              {openingWeaknesses.map((w) => (
                <div key={w.key} className="p-2 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-bold text-stone-100 truncate">
                      {w.eco ? `${w.eco} • ` : ''}{w.name}
                    </div>
                    <div className="text-[10px] text-stone-400">
                      {w.games} Partie{w.games === 1 ? '' : 'n'} • {w.openingErrors} Eröffnungsfehler ({w.totalErrors} gesamt)
                    </div>
                  </div>
                  {w.drillPackId && onOpenOpeningPack && (
                    <button onClick={() => onOpenOpeningPack(w.drillPackId)} className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-[11px] shrink-0 cursor-pointer">
                      Üben →
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-4 rounded-xl bg-stone-950 border border-amber-900/35 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="font-bold text-amber-300 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Lernstand-Backup (alle Bereiche)
          </div>
          <span className="text-[10px] text-stone-500 font-mono">
            {daysSinceBackup === null ? 'Noch kein Backup' : daysSinceBackup === 0 ? 'Heute gesichert' : `Vor ${daysSinceBackup} Tagen`}
          </span>
        </div>

        {(daysSinceBackup === null || daysSinceBackup >= 14) && (
          <div className="p-2 rounded-lg bg-amber-950/40 border border-amber-600/40 text-amber-200 text-[11px] flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Tipp: Sichere deinen Lernstand regelmäßig als .json-Datei, damit bei einem Gerätewechsel nichts verloren geht.</span>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <button onClick={onExportBackup} className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold flex items-center gap-1.5 transition cursor-pointer">
            <Download className="w-3.5 h-3.5" /> Backup exportieren (.json)
          </button>
          <button onClick={() => fileInputRef.current?.click()} className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 font-bold flex items-center gap-1.5 transition cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-emerald-400" /> Backup importieren (.json)
          </button>
          <input ref={fileInputRef} type="file" accept=".json,application/json" onChange={handleFileSelected} className="hidden" />
        </div>
        {backupStatus && (
          <div className={`p-2.5 rounded-lg border text-[11px] font-semibold ${backupStatus.type === 'error' ? 'bg-rose-950/60 border-rose-500/40 text-rose-200' : 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'}`}>
            {backupStatus.text}
          </div>
        )}
      </div>
    </div>
  );
});

DashboardPanel.displayName = 'DashboardPanel';
export default DashboardPanel;
