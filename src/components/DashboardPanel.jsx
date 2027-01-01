import React, { useRef, memo, useMemo, useState } from 'react';
import {
  User,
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
  AlertTriangle,
  Calendar,
  Radar
} from 'lucide-react';
import {
  getHeatmapDays,
  getActivityStreak,
  getDaysSinceLastBackup
} from '../utils/trainingHistory';

const WEEKDAYS = [
  { id: 'mo', label: 'Mo', focus: 'Eröffnung' },
  { id: 'di', label: 'Di', focus: 'Taktik/Drills' },
  { id: 'mi', label: 'Mi', focus: 'Partien-Review' },
  { id: 'do', label: 'Do', focus: 'Endspiel' },
  { id: 'fr', label: 'Fr', focus: 'Plan-Quiz' },
  { id: 'sa', label: 'Sa', focus: 'Buch/Struktur' },
  { id: 'so', label: 'So', focus: '5er-Prüfung' }
];

const DashboardPanel = memo(function DashboardPanel({
  sparringDoneCount,
  sparringTotal,
  dueQuizCount,
  masteredQuizCount,
  quizTotal,
  woodpecker,
  bpScore,
  survivalBest,
  blunderPuzzles,
  gameArchive,
  openingStats,
  activityLog,
  goalPlan,
  onSaveGoalPlan,
  onNavigate,
  onOpenOpeningPack,
  onOpenOpeningDrills,
  onOpenBlunderPuzzle,
  onExportBackup,
  onImportBackup,
  backupStatus
}) {
  const fileInputRef = useRef(null);
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalTitleInput, setGoalTitleInput] = useState(goalPlan?.title || '1900 Elo / Nächstes Turnier');
  const [goalDateInput, setGoalDateInput] = useState(goalPlan?.targetDate || '');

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

  const radarAxes = useMemo(() => {
    const opScore = Math.min(100, Math.max(18, Math.round((openingStats.mastered / Math.max(20, openingStats.mastered + openingStats.errors * 3 + 15)) * 100)));
    const tactScore = Math.min(100, Math.max(20, (survivalBest || 0) * 8 + (bpScore.total > 0 ? Math.round((bpScore.right / bpScore.total) * 35) : 25)));
    const stratScore = Math.min(100, Math.max(18, Math.round((masteredQuizCount / Math.max(1, quizTotal)) * 100)));
    const egScore = Math.min(100, Math.max(18, Math.round((sparringDoneCount / Math.max(1, sparringTotal)) * 100)));

    const recent = gameArchive.slice(0, 15);
    let clkErr = 0, clkTot = 0, winChances = 0, winConv = 0;
    for (const g of recent) {
      if (g.clockStats?.hasClockData) {
        clkErr += (g.clockStats.timeTroubleErrors || 0) + (g.clockStats.rushErrors || 0);
        clkTot += Math.max(1, g.clockStats.totalUserErrors || 0);
      }
      if (g.conversionStats?.peakAdvantage >= 2.5 && g.conversionStats.userOutcome !== 'unknown') {
        winChances++;
        if (g.conversionStats.userOutcome === 'win') winConv++;
      }
    }
    const timeScore = clkTot > 0 ? Math.max(20, Math.min(100, Math.round((1 - clkErr / (clkTot * 1.5)) * 100))) : 55;
    const convScore = winChances > 0 ? Math.max(20, Math.min(100, Math.round((winConv / winChances) * 100))) : 55;

    return [
      { label: 'Eröffnung', value: opScore },
      { label: 'Reflexe', value: tactScore },
      { label: 'Strategie', value: stratScore },
      { label: 'Endspiel', value: egScore },
      { label: 'Zeit', value: timeScore },
      { label: 'Verwertung', value: convScore }
    ];
  }, [openingStats, survivalBest, bpScore, masteredQuizCount, quizTotal, sparringDoneCount, sparringTotal, gameArchive]);

  const weakestAxis = useMemo(() => [...radarAxes].sort((a, b) => a.value - b.value)[0], [radarAxes]);

  const openingWeaknesses = Object.values(
    gameArchive.reduce((acc, g) => {
      const op = g.opening;
      if (!op || !op.name || op.name.includes('Unbekannte')) return acc;
      const errCount = (g.phaseBlunders?.opening || 0) + (g.phaseBlunders?.midgame || 0) + (g.phaseBlunders?.endgame || 0);
      const key = op.drillPackId || op.name;
      if (!acc[key]) acc[key] = { key, eco: op.eco || '', name: op.name, drillPackId: op.drillPackId || null, games: 0, openingErrors: 0, totalErrors: 0 };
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
      .map((g) => ({ id: g.id, acc: g.userSide === 'black' ? g.blackAccuracy : g.whiteAccuracy, label: `${g.whiteName} vs. ${g.blackName}` }))
      .filter((x) => typeof x.acc === 'number');
  }, [gameArchive]);

  const weeklyErrors = [
    {
      tag: 'Eröffnung',
      color: 'border-sky-500/40 bg-sky-950/25',
      title: openingStats.errors > 0 ? `${openingStats.errors} ungelöste Eröffnungs-Fehler` : openingWeaknesses[0] ? `Häufiger Patzer in: ${openingWeaknesses[0].name}` : 'Repertoire auffrischen (keine offenen Fehler!)',
      cta: 'Jetzt lösen',
      onClick: () => openingStats.errors > 0 ? onOpenOpeningDrills && onOpenOpeningDrills() : openingWeaknesses[0]?.drillPackId ? onOpenOpeningPack(openingWeaknesses[0].drillPackId) : onNavigate('openings')
    },
    {
      tag: 'Eigene Partie',
      color: 'border-rose-500/40 bg-rose-950/25',
      title: blunderPuzzles && blunderPuzzles.length > 0 ? blunderPuzzles[0].title : 'Scanne 10 Partien für persönliche Patzer-Drills',
      cta: blunderPuzzles?.length > 0 ? 'Besser ziehen' : 'Partien scannen',
      onClick: () => blunderPuzzles?.length > 0 && onOpenBlunderPuzzle ? onOpenBlunderPuzzle(blunderPuzzles[0]) : onNavigate('pgn')
    },
    {
      tag: 'Strategie & Endspiel',
      color: 'border-amber-500/40 bg-amber-950/25',
      title: dueQuizCount > 0 ? `${dueQuizCount} fällige Plan-Quizzes im SRS warten` : `Endspiel-Sparring: ${sparringDoneCount}/${sparringTotal} gemeistert`,
      cta: dueQuizCount > 0 ? 'Zum Quiz' : 'Zum Sparring',
      onClick: () => onNavigate(dueQuizCount > 0 ? 'quiz' : 'sparring')
    }
  ];

  const daysLeft = useMemo(() => {
    if (!goalPlan?.targetDate) return null;
    const target = new Date(goalPlan.targetDate);
    if (Number.isNaN(target.getTime())) return null;
    return Math.ceil((target.getTime() - Date.now()) / 86400000);
  }, [goalPlan?.targetDate]);

  const checkedDays = goalPlan?.checkedDays || [];
  const toggleWeekday = (id) => {
    if (!onSaveGoalPlan) return;
    const next = checkedDays.includes(id) ? checkedDays.filter((d) => d !== id) : [...checkedDays, id];
    onSaveGoalPlan({ ...(goalPlan || {}), checkedDays: next });
  };

  const cx = 110, cy = 92, R = 64;
  const axisPt = (idx, pct) => {
    const angle = (-90 + idx * 60) * (Math.PI / 180);
    const r = (pct / 100) * R;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };
  const radarPoly = radarAxes.map((a, i) => axisPt(i, a.value).map((n) => n.toFixed(1)).join(',')).join(' ');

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
            <User className="w-5 h-5 text-amber-400" /> Ich • Dein Schach-Cockpit
          </h2>
          <p className="text-stone-400 mt-0.5">Stärken-Radar, Fehler der Woche, Wochenplan &amp; persönlicher Auto-Coach.</p>
        </div>
        <span className="px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 font-extrabold flex items-center gap-1.5">
          <Flame className="w-4 h-4 text-amber-400" /> {activeStreak} Tage Serie
        </span>
      </div>

      <div className="p-4 rounded-xl bg-stone-950 border border-amber-800/35 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="flex flex-col items-center">
          <div className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5 mb-1">
            <Radar className="w-3.5 h-3.5" /> 6-Achsen-Spieler-Radar
          </div>
          <svg viewBox="0 0 220 185" className="w-full max-w-[230px]">
            {[33, 66, 100].map((lvl) => (
              <polygon key={lvl} fill="none" stroke="#292524" strokeWidth="1" points={[0, 1, 2, 3, 4, 5].map((i) => axisPt(i, lvl).map((n) => n.toFixed(1)).join(',')).join(' ')} />
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const [x2, y2] = axisPt(i, 100);
              const [lx, ly] = axisPt(i, 124);
              return (
                <g key={i}>
                  <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#44403c" strokeWidth="0.8" />
                  <text x={lx} y={ly + 3} textAnchor="middle" fill="#d6d3d1" fontSize="9" fontWeight="700">{radarAxes[i].label}</text>
                </g>
              );
            })}
            <polygon points={radarPoly} fill="rgba(245, 158, 11, 0.28)" stroke="#f59e0b" strokeWidth="2" />
            {radarAxes.map((a, i) => {
              const [px, py] = axisPt(i, a.value);
              return <circle key={a.label} cx={px} cy={py} r="3" fill="#fbbf24" />;
            })}
          </svg>
        </div>

        <div className="space-y-2.5">
          <div className="font-extrabold text-white text-sm flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" /> Größter Elo-Hebel aktuell
          </div>
          {weakestAxis && (
            <div className="p-2.5 rounded-xl bg-amber-950/35 border border-amber-500/40 text-amber-100">
              Bereich <strong className="text-amber-300">{weakestAxis.label}</strong> ({weakestAxis.value}/100) hat gerade das größte Wachstumspotenzial!
            </div>
          )}
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">
            {radarAxes.map((a) => (
              <div key={a.label} className="px-2 py-1 rounded-lg bg-stone-900 border border-stone-800 flex justify-between">
                <span className="text-stone-400">{a.label}</span>
                <strong className={a.value >= 70 ? 'text-emerald-300' : a.value >= 45 ? 'text-amber-300' : 'text-rose-300'}>{a.value}%</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="font-extrabold text-amber-300 flex items-center gap-1.5 text-sm">
          <AlertTriangle className="w-4 h-4 text-rose-400" /> Fehler der Woche (2-Minuten-Wiederholung)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {weeklyErrors.map((err, i) => (
            <div key={i} className={`p-3 rounded-xl border flex flex-col justify-between gap-2.5 ${err.color}`}>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400">{err.tag}</div>
                <div className="font-bold text-stone-100 mt-0.5 line-clamp-2">{err.title}</div>
              </div>
              <button onClick={err.onClick} className="w-full py-1.5 rounded-lg bg-stone-900/90 hover:bg-stone-800 border border-stone-700 text-amber-300 font-extrabold cursor-pointer">
                {err.cta} →
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold text-indigo-300 flex items-center gap-1.5">
            <Calendar className="w-4 h-4" /> Wochenplan &amp; Ziel: <span className="text-white">{goalPlan?.title || '1900 Elo / Nächstes Turnier'}</span>
          </div>
          <div className="flex items-center gap-2">
            {daysLeft !== null && (
              <span className="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/40 text-indigo-200 font-bold text-[11px]">
                {daysLeft > 0 ? `Noch ${daysLeft} Tage` : daysLeft === 0 ? 'Heute!' : 'Ziel erreicht!'}
              </span>
            )}
            <button onClick={() => setEditingGoal((v) => !v)} className="text-[11px] text-stone-400 hover:text-amber-300 underline cursor-pointer">
              {editingGoal ? 'Schließen' : 'Ziel ändern'}
            </button>
          </div>
        </div>
        {editingGoal && onSaveGoalPlan && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-2.5 rounded-lg bg-stone-900 border border-stone-700">
            <input type="text" value={goalTitleInput} onChange={(e) => setGoalTitleInput(e.target.value)} placeholder="Ziel (z. B. Vereinsturnier / 1900 Elo)" className="rounded bg-stone-950 border border-stone-700 px-2 py-1.5 text-stone-100" />
            <input type="date" value={goalDateInput} onChange={(e) => setGoalDateInput(e.target.value)} className="rounded bg-stone-950 border border-stone-700 px-2 py-1.5 text-stone-100" />
            <button onClick={() => { onSaveGoalPlan({ ...(goalPlan || {}), title: goalTitleInput.trim() || 'Schach-Ziel', targetDate: goalDateInput }); setEditingGoal(false); }} className="rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-3 py-1.5 cursor-pointer">
              Speichern
            </button>
          </div>
        )}
        <div className="grid grid-cols-7 gap-1.5">
          {WEEKDAYS.map((wd) => {
            const done = checkedDays.includes(wd.id);
            return (
              <button key={wd.id} onClick={() => toggleWeekday(wd.id)} className={`p-1.5 rounded-lg border text-center cursor-pointer transition ${done ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200' : 'bg-stone-900 border-stone-800 text-stone-400 hover:border-stone-600'}`} title={`${wd.label}: ${wd.focus}`}>
                <div className="font-extrabold text-[11px]">{done ? '✓' : wd.label}</div>
                <div className="text-[9px] truncate mt-0.5">{wd.focus}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
          <div className="text-stone-400 flex items-center gap-1"><Compass className="w-3.5 h-3.5 text-sky-400" /> Eröffnungen</div>
          <div className="text-base font-extrabold text-sky-300">{openingStats.mastered} OK</div>
        </div>
        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
          <div className="text-stone-400 flex items-center gap-1"><Swords className="w-3.5 h-3.5 text-emerald-400" /> Sparring</div>
          <div className="text-base font-extrabold text-emerald-300">{sparringDoneCount} / {sparringTotal}</div>
        </div>
        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
          <div className="text-stone-400 flex items-center gap-1"><Brain className="w-3.5 h-3.5 text-amber-400" /> Quiz</div>
          <div className="text-base font-extrabold text-amber-300">{masteredQuizCount} / {quizTotal}</div>
        </div>
        <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
          <div className="text-stone-400 flex items-center gap-1"><Timer className="w-3.5 h-3.5 text-cyan-400" /> Woodpecker</div>
          <div className="text-base font-extrabold text-cyan-300">Zyklus #{woodpecker.cycle}</div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-bold text-stone-300 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Trainings-Aktivität (letzte 12 Wochen)</span>
          <span className="text-[10px] text-stone-500">Heute: {bpScore.total} Drills • {heatmapDays[heatmapDays.length - 1]?.count || 0} Aktionen</span>
        </div>
        <div className="grid grid-cols-14 sm:grid-cols-21 gap-1">
          {heatmapDays.map((d) => {
            const cls = d.count === 0 ? 'bg-stone-900 border-stone-800' : d.count <= 2 ? 'bg-emerald-950 border-emerald-800' : d.count <= 5 ? 'bg-emerald-700 border-emerald-500' : 'bg-emerald-400 border-emerald-300';
            return <div key={d.key} title={`${d.key}: ${d.count} Trainings-Aktionen`} className={`h-3.5 rounded-[3px] border ${cls}`} />;
          })}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="font-bold text-cyan-300 flex items-center gap-1.5"><TrendingUp className="w-4 h-4" /> Genauigkeit &amp; Fehler-Muster ({gameArchive.length} Partien)</div>
          <button onClick={() => onNavigate('pgn')} className="text-cyan-400 hover:underline font-semibold cursor-pointer">Partie importieren →</button>
        </div>
        {accTrend.length >= 2 && (
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>Genauigkeits-Trend (letzte {accTrend.length} Partien)</span>
              <span className="text-emerald-300 font-bold">Ø {Math.round(accTrend.reduce((s, x) => s + x.acc, 0) / accTrend.length)}%</span>
            </div>
            <div className="h-16 bg-stone-900/90 rounded-lg border border-stone-800 p-1">
              <svg viewBox="0 0 240 60" preserveAspectRatio="none" className="w-full h-full">
                <polyline fill="none" stroke="#34d399" strokeWidth="2.2" points={accTrend.map((pt, i) => `${((i / Math.max(1, accTrend.length - 1)) * 232 + 4).toFixed(1)},${(56 - (Math.max(20, Math.min(100, pt.acc)) - 20) * (50 / 80)).toFixed(1)}`).join(' ')} />
                {accTrend.map((pt, i) => (
                  <circle key={pt.id} cx={(i / Math.max(1, accTrend.length - 1)) * 232 + 4} cy={56 - (Math.max(20, Math.min(100, pt.acc)) - 20) * (50 / 80)} r="3" fill="#f59e0b">
                    <title>{`${pt.label}: ${pt.acc}%`}</title>
                  </circle>
                ))}
              </svg>
            </div>
          </div>
        )}
        {totalPhaseErrs > 0 && (
          <div className="grid grid-cols-3 gap-2 text-center">
            {[{ label: 'Eröffnung', val: phaseTotals.opening, col: 'text-sky-300' }, { label: 'Mittelspiel', val: phaseTotals.midgame, col: 'text-amber-300' }, { label: 'Endspiel', val: phaseTotals.endgame, col: 'text-rose-400' }].map((p) => (
              <div key={p.label} className="p-2 rounded-lg bg-stone-900 border border-stone-800">
                <div className="text-stone-400 text-[11px]">{p.label}</div>
                <div className={`text-sm font-extrabold ${p.col}`}>{p.val} Fehler</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 rounded-xl bg-stone-950 border border-amber-900/35 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="font-bold text-amber-300 flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> Lernstand-Backup (alle Bereiche)</div>
          <span className="text-[10px] text-stone-500 font-mono">
            {daysSinceBackup === null ? 'Noch kein Backup' : daysSinceBackup === 0 ? 'Heute gesichert' : `Vor ${daysSinceBackup} Tagen`}
          </span>
        </div>
        {(daysSinceBackup === null || daysSinceBackup >= 14) && (
          <div className="p-2 rounded-lg bg-amber-950/40 border border-amber-600/40 text-amber-200 text-[11px] flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Tipp: Sichere deinen Lernstand regelmäßig als .json-Datei!</span>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <button onClick={onExportBackup} className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold flex items-center gap-1.5 transition cursor-pointer"><Download className="w-3.5 h-3.5" /> Backup exportieren (.json)</button>
          <button onClick={() => fileInputRef.current?.click()} className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 font-bold flex items-center gap-1.5 transition cursor-pointer"><Upload className="w-3.5 h-3.5 text-emerald-400" /> Backup importieren (.json)</button>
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
