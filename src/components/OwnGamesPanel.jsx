import React, { memo, useState } from 'react';
import {
  Search,
  Upload,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  Cpu,
  History,
  BookOpen,
  Compass,
  Swords,
  BookmarkPlus,
  Activity,
  AlertTriangle,
  Target,
  Eye,
  Clock,
  Layers,
  BarChart3,
  XCircle,
  ShieldAlert,
  Play,
  GraduationCap,
  PlusCircle,
  Radar,
  TrendingUp
} from 'lucide-react';
import { MOVE_CLASS_META, formatClockSec } from '../utils/gameBlunderScanner';
import { ERROR_REASON_META } from '../utils/deepReviewHelpers';
import { scoutOpponent } from '../utils/opponentScouter';

const OwnGamesPanel = memo(function OwnGamesPanel({
  pgnSubTab,
  setPgnSubTab,
  // Username Import
  fetchPlatform,
  setFetchPlatform,
  fetchUsername,
  setFetchUsername,
  fetchedGames,
  isFetchingGames,
  fetchError,
  onFetchGames,
  onSelectFetchedGame,
  onBatchScanFetchedGames,
  onCancelBatchScan,
  batchScanProgress,
  onOpenBookChapter,
  onOpenSparringGroup,
  onSparFromAnalysisPos,
  onPlayRefutationLine,
  onPlayBestLine,
  isPlayingLine,
  opponentThreat,
  isCheckingThreat,
  onCheckOpponentThreat,
  onClearOpponentThreat,
  onSaveOpeningGap,
  gapSaveNotice,
  coachTourIndex,
  onStartCoachTour,
  onStepCoachTour,
  onCloseCoachTour,
  // PGN & Scan
  scanSide,
  setScanSide,
  scanPgnInput,
  setScanPgnInput,
  scanError,
  onFastScan,
  onDeepScan,
  onCancelDeepScan,
  deepScanProgress,
  // Review & Archive
  gameReview,
  gameArchive,
  onLoadArchivedReview,
  activeReviewPly,
  isExploringAnalysis,
  jumpToReviewPly,
  // Buchzüge, Eröffnung & Synergien
  showBookArrows,
  setShowBookArrows,
  analysisPrinciples,
  onOpenOpeningPack,
  onOpenOpeningInTheory,
  onSaveOpeningAsDrill,
  onSparFromCurrentPosition,
  onPlayBookContinuation,
  // Schlüsselmomente (Key Moments)
  keyMoments,
  activeKeyMoment,
  keyMomentResult,
  onStartKeyMoment,
  onRevealKeyMoment,
  onCloseKeyMoment,
  // Blunder Puzzles
  blunderPuzzles,
  currentBlunderPuzzle,
  setSelectedBlunderId,
  onDeleteBlunder,
  // PGN Studies
  customPgnLessons,
  currentPgnLesson,
  setSelectedPgnId,
  onDeletePgnLesson,
  setShowPgnModal
}) {
  const [showOpeningDetails, setShowOpeningDetails] = useState(false);
  const [archiveSearch, setArchiveSearch] = useState('');
  const [onlyDueBlunders, setOnlyDueBlunders] = useState(false);
  const [timeClassFilter, setTimeClassFilter] = useState('all');
  const [scoutOpen, setScoutOpen] = useState(false);
  const [scoutPlatform, setScoutPlatform] = useState('chesscom');
  const [scoutUser, setScoutUser] = useState('');
  const [scoutLoading, setScoutLoading] = useState(false);
  const [scoutErr, setScoutErr] = useState('');
  const [scoutResult, setScoutResult] = useState(null);

  const handleRunScout = async () => {
    setScoutErr('');
    setScoutLoading(true);
    try { setScoutResult(await scoutOpponent(scoutPlatform, scoutUser, 20)); }
    catch (err) { setScoutErr(err.message || 'Gegner-Scouting fehlgeschlagen.'); }
    finally { setScoutLoading(false); }
  };
  const visibleArchive = gameArchive.filter((a) => {
    const q = archiveSearch.trim().toLowerCase();
    if (!q) return true;
    return `${a.whiteName} ${a.blackName} ${a.opening?.name || ''} ${a.opening?.eco || ''}`.toLowerCase().includes(q);
  });
  const nowMs = Date.now();
  const visibleBlunders = onlyDueBlunders ? blunderPuzzles.filter((bp) => !bp.nextDue || bp.nextDue <= nowMs) : blunderPuzzles;

  const tcFilteredArchive = timeClassFilter === 'all' ? gameArchive : gameArchive.filter((g) => (g.timeClass || 'other') === timeClassFilter);
  const seasonSlice = tcFilteredArchive.slice(0, 10);
  const prevSeasonSlice = tcFilteredArchive.slice(10, 20);
  const prevAvgAcc = prevSeasonSlice.length >= 3
    ? Math.round(prevSeasonSlice.reduce((s, g) => s + (g.userSide === 'black' ? g.blackAccuracy : g.whiteAccuracy || 0), 0) / prevSeasonSlice.length)
    : null;
  const seasonReport = (() => {
    if (seasonSlice.length < 2) return null;
    let totalAcc = 0, wAcc = 0, wCnt = 0, bAcc = 0, bCnt = 0;
    const phase = { opening: 0, midgame: 0, endgame: 0 };
    let clockGames = 0, ttErrs = 0, rushErrs = 0, totClkErrs = 0;
    const opMap = {};
    for (const g of seasonSlice) {
      const acc = g.userSide === 'black' ? g.blackAccuracy : g.whiteAccuracy;
      if (typeof acc === 'number') {
        totalAcc += acc;
        if (g.userSide === 'black') { bAcc += acc; bCnt++; } else { wAcc += acc; wCnt++; }
      }
      phase.opening += g.phaseBlunders?.opening || 0;
      phase.midgame += g.phaseBlunders?.midgame || 0;
      phase.endgame += g.phaseBlunders?.endgame || 0;
      if (g.clockStats?.hasClockData) {
        clockGames++;
        ttErrs += g.clockStats.timeTroubleErrors || 0;
        rushErrs += g.clockStats.rushErrors || 0;
        totClkErrs += g.clockStats.totalUserErrors || 0;
      }
      const op = g.opening;
      if (op && op.name && !op.name.includes('Unbekannte')) {
        const key = op.drillPackId || op.name;
        if (!opMap[key]) opMap[key] = { key, eco: op.eco || '', name: op.name, drillPackId: op.drillPackId || null, games: 0, errs: 0 };
        opMap[key].games += 1;
        opMap[key].errs += (g.phaseBlunders?.opening || 0) + (g.phaseBlunders?.midgame || 0) + (g.phaseBlunders?.endgame || 0);
      }
    }
    const topOpenings = Object.values(opMap).sort((a, b) => b.errs - a.errs || b.games - a.games).slice(0, 3);
    const worstPhase = phase.endgame >= phase.midgame && phase.endgame >= phase.opening
      ? { label: 'Endspiel', chId: 'ch-7-endgame-strategy' }
      : phase.midgame >= phase.opening
      ? { label: 'Mittelspiel', chId: 'ch-4-prophylaxis-calc' }
      : { label: 'Eröffnung', chId: 'ch-9-opening-bridge' };
    let winningChances = 0, convertedWins = 0, toughPositions = 0, savedGames = 0;
    const reasonTotals = { hanging: 0, tactic: 0, missed_win: 0, bad_trade: 0, king_safety: 0, positional: 0 };
    for (const g of seasonSlice) {
      const cs = g.conversionStats;
      if (cs && cs.userOutcome && cs.userOutcome !== 'unknown') {
        if (cs.peakAdvantage >= 2.5) { winningChances++; if (cs.userOutcome === 'win') convertedWins++; }
        if (cs.worstDisadvantage <= -2.5) { toughPositions++; if (cs.userOutcome === 'win' || cs.userOutcome === 'draw') savedGames++; }
      }
      if (g.reasonCounts) Object.keys(reasonTotals).forEach((k) => { reasonTotals[k] += g.reasonCounts[k] || 0; });
    }
    const totalReasons = Object.values(reasonTotals).reduce((s, v) => s + v, 0);
    const reasonBreakdown = totalReasons > 0
      ? Object.entries(reasonTotals).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([code, count]) => ({
          code, count, pct: Math.round((count / totalReasons) * 100), ...(ERROR_REASON_META[code] || ERROR_REASON_META.positional)
        }))
      : [];
    return {
      count: seasonSlice.length,
      avgAcc: Math.round(totalAcc / seasonSlice.length),
      whiteAvg: wCnt > 0 ? Math.round(wAcc / wCnt) : null,
      blackAvg: bCnt > 0 ? Math.round(bAcc / bCnt) : null,
      phase, worstPhase, clockGames, ttErrs, rushErrs, totClkErrs, topOpenings,
      winningChances, convertedWins, toughPositions, savedGames, reasonBreakdown
    };
  })();

  const opening = gameReview?.opening || null;
  const activePoint =
    gameReview?.timeline && activeReviewPly >= 0
      ? gameReview.timeline[activeReviewPly]
      : null;

  const renderOpeningCard = (compact = false) => {
    if (!opening || !opening.name) return null;
    const bookPliesCount = opening.bookDepthPly || 0;
    const outPly = opening.firstOutOfBookPly;
    const outMoveNum = outPly ? Math.ceil(outPly / 2) : null;
    const deviatorLabel =
      opening.deviatorColor === 'w'
        ? 'Weiß'
        : opening.deviatorColor === 'b'
        ? 'Schwarz'
        : null;

    return (
      <div className="p-3.5 rounded-xl bg-gradient-to-br from-amber-950/35 via-stone-950 to-stone-950 border border-amber-700/40 space-y-2.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              {opening.eco && (
                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-mono font-bold text-[10px]">
                  {opening.eco}
                </span>
              )}
              <span className="px-2 py-0.5 rounded bg-stone-900 border border-amber-800/40 text-amber-200 text-[10px] font-bold">
                📖 {bookPliesCount} Buch-Halbzüge
              </span>
              {outMoveNum && deviatorLabel && (
                <span className="text-[10px] text-stone-400">
                  • {deviatorLabel} verließ Buch in Zug {outMoveNum}
                </span>
              )}
            </div>
            <div className="font-extrabold text-amber-100 text-xs sm:text-sm leading-snug flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{opening.name}</span>
            </div>
          </div>

          {opening.summary && (
            <button
              onClick={() => setShowOpeningDetails((s) => !s)}
              className="text-[10px] font-bold text-amber-300 hover:underline shrink-0 cursor-pointer"
            >
              {showOpeningDetails ? 'Weniger' : 'Pläne & Infos'}
            </button>
          )}
        </div>

        {opening.bookMovesAtDeviation?.length > 0 && outMoveNum && (
          <div className="text-[11px] text-stone-300">
            <span className="text-stone-400">Buch-Alternativen bei Abweichung (Zug {outMoveNum}): </span>
            <span className="font-mono font-bold text-amber-300">
              {opening.bookMovesAtDeviation.join(', ')}
            </span>
          </div>
        )}

        {showOpeningDetails && (
          <div className="p-2.5 rounded-lg bg-stone-900/90 border border-stone-800 space-y-1.5 text-[11px] text-stone-300">
            {opening.summary && <p className="leading-relaxed">{opening.summary}</p>}
            {opening.strategicGoals?.length > 0 && (
              <ul className="space-y-1 text-emerald-200/90">
                {opening.strategicGoals.slice(0, 3).map((g, i) => (
                  <li key={i}>• {g}</li>
                ))}
              </ul>
            )}
            {opening.pawnStructure && (
              <div className="text-stone-400 pt-1 border-t border-stone-800">
                <strong className="text-stone-300">Struktur:</strong> {opening.pawnStructure}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {opening.drillPackId && onOpenOpeningPack && (
            <button
              onClick={() => onOpenOpeningPack(opening.drillPackId)}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-[11px] flex items-center gap-1 cursor-pointer transition"
            >
              <Target className="w-3.5 h-3.5" />
              Eröffnung üben →
            </button>
          )}
          {opening.openingMoves?.length > 0 && onOpenOpeningInTheory && (
            <button
              onClick={() => onOpenOpeningInTheory(opening.openingMoves)}
              className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-amber-800/40 text-amber-200 font-bold text-[11px] flex items-center gap-1 cursor-pointer transition"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              {compact ? 'Theorie' : 'In Theorie-Tab öffnen'}
            </button>
          )}
          {opening.openingMoves?.length >= 2 && onSaveOpeningAsDrill && (
            <button
              onClick={() => onSaveOpeningAsDrill(gameReview)}
              className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-sky-300 font-bold text-[11px] flex items-center gap-1 cursor-pointer transition"
              title="Speichert die Eröffnungszüge dieser Partie als eigenes Paket im Eröffnungs-Abfrage-Modus"
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              Als Drill speichern
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="salon-card rounded-2xl p-5 space-y-4">
      <div className="grid grid-cols-3 gap-1.5 border-b border-stone-800 pb-3">
        <button
          onClick={() => setPgnSubTab('blunders')}
          className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            pgnSubTab === 'blunders'
              ? 'bg-cyan-600 text-white shadow'
              : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
          }`}
        >
          🔍 Import &amp; Patzer ({blunderPuzzles.length})
        </button>
        <button
          onClick={() => setPgnSubTab('analysis')}
          className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            pgnSubTab === 'analysis'
              ? 'bg-emerald-600 text-white shadow'
              : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
          }`}
        >
          📊 Analysebrett
        </button>
        <button
          onClick={() => setPgnSubTab('studies')}
          className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            pgnSubTab === 'studies'
              ? 'bg-amber-500 text-stone-950 shadow'
              : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
          }`}
        >
          📚 PGN-Studien ({customPgnLessons.length})
        </button>
      </div>

      {pgnSubTab === 'blunders' ? (
        <div className="space-y-4 text-xs">
          {/* 1-KLICK USERNAME IMPORT (Chess.com / Lichess) */}
          <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-2.5">
            <div className="font-bold text-amber-300 flex items-center gap-1.5">
              <Download className="w-4 h-4" />
              1-Klick-Import per Benutzername (Chess.com / Lichess)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['chesscom', 'lichess'].map((plat) => (
                <button
                  key={plat}
                  onClick={() => setFetchPlatform(plat)}
                  className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                    fetchPlatform === plat
                      ? 'bg-amber-500 text-stone-950'
                      : 'bg-stone-800 text-stone-300'
                  }`}
                >
                  {plat === 'chesscom' ? 'Chess.com' : 'Lichess'}
                </button>
              ))}
              <input
                type="text"
                value={fetchUsername}
                onChange={(e) => setFetchUsername(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onFetchGames()}
                placeholder="Dein Benutzername..."
                className="flex-1 min-w-[140px] rounded-lg bg-stone-900 border border-stone-700 px-2.5 py-1 text-stone-100"
              />
              <button
                onClick={onFetchGames}
                disabled={isFetchingGames}
                className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold cursor-pointer"
              >
                {isFetchingGames ? 'Lädt…' : 'Partien laden'}
              </button>
            </div>
            {fetchError && (
              <div className="p-2 rounded-lg bg-rose-950/60 text-rose-200">
                {fetchError}
              </div>
            )}
            {fetchedGames.length > 1 && onBatchScanFetchedGames && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button onClick={() => onBatchScanFetchedGames(fetchedGames.slice(0, 10), false)} disabled={Boolean(batchScanProgress) || Boolean(deepScanProgress)} className="px-3 py-1.5 rounded-lg bg-cyan-600/25 hover:bg-cyan-600/35 border border-cyan-500/50 text-cyan-200 font-bold text-[11px] flex items-center gap-1.5 cursor-pointer disabled:opacity-50">
                  <Layers className="w-3.5 h-3.5" />
                  {batchScanProgress && !batchScanProgress.isDeep ? `Schnell-Scan: ${batchScanProgress.current}/${batchScanProgress.total}…` : `Letzte ${Math.min(10, fetchedGames.length)} Partien scannen (Schnell)`}
                </button>
                <button onClick={() => onBatchScanFetchedGames(fetchedGames.slice(0, 10), true)} disabled={Boolean(batchScanProgress) || Boolean(deepScanProgress)} className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-200 font-bold text-[11px] flex items-center gap-1.5 cursor-pointer disabled:opacity-50">
                  <Cpu className="w-3.5 h-3.5" />
                  {batchScanProgress && batchScanProgress.isDeep ? `Stockfish Deep: Partie ${batchScanProgress.current}/${batchScanProgress.total}${batchScanProgress.plyText ? ` (${batchScanProgress.plyText})` : ''}…` : `Letzte ${Math.min(10, fetchedGames.length)} mit Stockfish tief scannen`}
                </button>
                {batchScanProgress && onCancelBatchScan && (
                  <button onClick={onCancelBatchScan} className="px-2.5 py-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-900 border border-rose-500/50 text-rose-200 font-bold text-[11px] flex items-center gap-1 cursor-pointer">
                    <XCircle className="w-3.5 h-3.5" /> Stopp
                  </button>
                )}
              </div>
            )}
            {fetchedGames.length > 0 && (
              <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto pt-1">
                {fetchedGames.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => onSelectFetchedGame(g)}
                    className="p-2 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 flex items-center justify-between gap-2 text-left cursor-pointer"
                  >
                    <div className="truncate">
                      <span className="font-semibold text-stone-100">
                        {g.white} vs. {g.black}
                      </span>
                      <span className="text-stone-400 ml-1.5 text-[11px]">
                        ({g.timeClass} • {g.date})
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                        g.resultBadge === 'Sieg'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : g.resultBadge === 'Remis'
                          ? 'bg-stone-700 text-stone-200'
                          : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {g.resultBadge}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PGN-EINGABE & SCAN-BUTTONS (Schnell + Stockfish Deep Scan!) */}
          <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-cyan-300">
                Partie auswerten (PGN):
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-stone-400">Farbe:</span>
                <button
                  onClick={() => setScanSide('white')}
                  className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                    scanSide === 'white'
                      ? 'bg-stone-100 text-stone-950'
                      : 'bg-stone-800 text-stone-300'
                  }`}
                >
                  Weiß
                </button>
                <button
                  onClick={() => setScanSide('black')}
                  className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                    scanSide === 'black'
                      ? 'bg-stone-600 text-white'
                      : 'bg-stone-800 text-stone-300'
                  }`}
                >
                  Schwarz
                </button>
              </div>
            </div>

            <textarea
              rows={3}
              value={scanPgnInput}
              onChange={(e) => setScanPgnInput(e.target.value)}
              placeholder="Wähle oben eine Partie per Klick oder füge hier PGN-Text ein..."
              className="w-full rounded-xl bg-stone-900 border border-stone-700 p-2 font-mono text-xs text-stone-100"
            />
            {scanError && (
              <div className="p-2 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-200">
                {scanError}
              </div>
            )}

            {deepScanProgress && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[11px] text-cyan-300 font-bold">
                  <span>
                    Stockfish Deep-Scan (Tiefe 10): {deepScanProgress.current} /{' '}
                    {deepScanProgress.total}
                  </span>
                  {onCancelDeepScan && (
                    <button
                      onClick={onCancelDeepScan}
                      className="px-2 py-0.5 rounded bg-rose-950/80 hover:bg-rose-900 border border-rose-600/60 text-rose-200 text-[10px] font-bold cursor-pointer"
                    >
                      Abbrechen
                    </button>
                  )}
                </div>
                <div className="w-full h-2 rounded-full bg-stone-800 overflow-hidden">
                  <div
                    className="h-full bg-cyan-500 transition-all duration-150"
                    style={{
                      width: `${Math.round(
                        (deepScanProgress.current /
                          Math.max(1, deepScanProgress.total)) *
                          100
                      )}%`
                    }}
                  />
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                onClick={onDeepScan}
                disabled={Boolean(deepScanProgress)}
                className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Cpu className="w-3.5 h-3.5" />
                Mit Stockfish tief analysieren (Genau)
              </button>
              <button
                onClick={onFastScan}
                disabled={Boolean(deepScanProgress)}
                className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                Sofort-Scan (1s)
              </button>
            </div>
          </div>

          {/* GAME REVIEW + ERÖFFNUNG + EVAL-GRAPH */}
          {gameReview && (
            <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-bold text-white text-sm">
                  {gameReview.whiteName} vs. {gameReview.blackName}{' '}
                  <span className="text-stone-400 font-normal text-xs">
                    ({gameReview.result})
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 text-[10px] font-bold">
                  {gameReview.isDeep ? 'Stockfish Deep-Scan' : 'Sofort-Scan'}
                </span>
              </div>

              {renderOpeningCard(false)}

              {gameReview.clockStats?.hasClockData && (
                <div className="p-2.5 rounded-xl bg-stone-900/90 border border-stone-700 text-[11px] text-stone-200 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Zeitnot- &amp; Tempo-Diagnose:</span>
                  <span>{gameReview.clockStats.timeTroubleErrors} von {gameReview.clockStats.totalUserErrors} Fehlern unter 1 Min. • {gameReview.clockStats.rushErrors} zu schnell (&le; 5s)</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="p-2 rounded-xl bg-stone-900 border border-stone-700 flex items-center justify-between">
                  <span className="text-stone-300 font-semibold truncate">
                    ⬜ {gameReview.whiteName}
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-stone-100 text-stone-950 font-extrabold">
                    {gameReview.whiteAccuracy}%
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-stone-900 border border-stone-700 flex items-center justify-between">
                  <span className="text-stone-300 font-semibold truncate">
                    ⬛ {gameReview.blackName}
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-stone-700 text-white font-extrabold">
                    {gameReview.blackAccuracy}%
                  </span>
                </div>
              </div>

              {/* Interaktiver SVG Eval-Graph */}
              {gameReview.timeline?.length > 1 && (
                <div className="w-full h-24 bg-[#1e1b18] rounded-xl border border-stone-800 overflow-hidden">
                  <svg
                    viewBox="0 0 300 100"
                    preserveAspectRatio="none"
                    className="w-full h-full"
                  >
                    <line
                      x1="0"
                      y1="50"
                      x2="300"
                      y2="50"
                      stroke="#57534e"
                      strokeDasharray="3,3"
                      strokeWidth="0.8"
                    />
                    <polygon
                      fill="rgba(245, 240, 230, 0.85)"
                      points={
                        `0,100 ` +
                        gameReview.timeline
                          .map((pt, idx) => {
                            const x =
                              (idx /
                                Math.max(1, gameReview.timeline.length - 1)) *
                              300;
                            const y = 50 - (pt.evalWhite / 8) * 46;
                            return `${x.toFixed(1)},${y.toFixed(1)}`;
                          })
                          .join(' ') +
                        ` 300,100`
                      }
                    />
                    <polyline
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="1.6"
                      points={gameReview.timeline
                        .map((pt, idx) => {
                          const x =
                            (idx /
                              Math.max(1, gameReview.timeline.length - 1)) *
                            300;
                          const y = 50 - (pt.evalWhite / 8) * 46;
                          return `${x.toFixed(1)},${y.toFixed(1)}`;
                        })
                        .join(' ')}
                    />
                    {gameReview.timeline.map((pt, idx) => {
                      const x =
                        (idx / Math.max(1, gameReview.timeline.length - 1)) *
                        300;
                      const y = 50 - (pt.evalWhite / 8) * 46;
                      const isBad =
                        pt.classification === 'blunder' ||
                        pt.classification === 'mistake';
                      const isAct = activeReviewPly === idx;
                      return (
                        <circle
                          key={idx}
                          cx={x}
                          cy={y}
                          r={isAct ? 4.2 : isBad ? 3.2 : 1.6}
                          fill={
                            pt.classification === 'blunder'
                              ? '#ef4444'
                              : pt.classification === 'mistake'
                              ? '#f97316'
                              : isAct
                              ? '#06b6d4'
                              : 'transparent'
                          }
                          className="cursor-pointer"
                          onClick={() => {
                            setPgnSubTab('analysis');
                            jumpToReviewPly(idx);
                          }}
                        />
                      );
                    })}
                  </svg>
                </div>
              )}

              {gameReview.clockStats?.hasClockData && (
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-stone-400">
                    <span className="flex items-center gap-1 font-bold text-stone-300">
                      <Clock className="w-3 h-3 text-amber-400" /> Bedenkzeit pro Zug (Rot = Zeitnot &le;60s / Verblitzt)
                    </span>
                    <span>Klick springt zum Zug</span>
                  </div>
                  <div className="h-11 bg-stone-900/90 rounded-lg border border-stone-800 px-1 py-1 flex items-end gap-[2px] overflow-hidden">
                    {(() => {
                      const pts = gameReview.timeline.slice(1);
                      const maxT = Math.max(15, ...pts.map((p) => p.timeSpentSec || 0));
                      return pts.map((pt) => {
                        const sec = pt.timeSpentSec ?? 0;
                        const hPct = Math.max(8, Math.min(100, Math.round((sec / maxT) * 100)));
                        const isErr = pt.classification === 'blunder' || pt.classification === 'mistake';
                        const isTimeTrouble = pt.clockSec !== null && pt.clockSec <= 60;
                        const isAct = activeReviewPly === pt.ply;
                        const barCls = isAct ? 'bg-cyan-400' : isErr && (isTimeTrouble || sec <= 5) ? 'bg-rose-500' : isErr ? 'bg-orange-400' : pt.color === 'w' ? 'bg-stone-300/75' : 'bg-stone-500/80';
                        return (
                          <button
                            key={pt.ply}
                            type="button"
                            onClick={() => { setPgnSubTab('analysis'); jumpToReviewPly(pt.ply); }}
                            style={{ height: `${hPct}%` }}
                            className={`flex-1 min-w-[2px] rounded-t-[2px] cursor-pointer hover:brightness-125 transition ${barCls}`}
                            title={`Zug ${pt.moveNum} (${pt.san}): ${sec}s gebraucht • Rest: ${formatClockSec(pt.clockSec) || '?'}`}
                          />
                        );
                      });
                    })()}
                  </div>
                </div>
              )}

              {gameReview.gameThemes?.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Erkannte Themen:</span>
                  {gameReview.gameThemes.map((th) => (
                    <div key={th.id} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-stone-900 border border-stone-700 text-[11px]">
                      <span className="text-amber-200 font-semibold">{th.label}</span>
                      {th.bookChapterId && onOpenBookChapter && (
                        <button onClick={() => onOpenBookChapter(th.bookChapterId)} className="text-indigo-300 hover:text-indigo-200 font-bold underline cursor-pointer ml-0.5">Buch</button>
                      )}
                      {th.sparringGroup && onOpenSparringGroup && (
                        <button onClick={() => onOpenSparringGroup(th.sparringGroup)} className="text-emerald-300 hover:text-emerald-200 font-bold underline cursor-pointer ml-0.5">Sparring</button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 text-center text-[11px]">
                {[
                  { key: 'book', label: '📖 Buch', color: 'text-amber-300' },
                  { key: 'brilliant', label: '!! Brill.', color: 'text-teal-300' },
                  { key: 'great', label: '! Groß.', color: 'text-sky-300' },
                  { key: 'best', label: '★ Stark', color: 'text-emerald-400' },
                  { key: 'inaccuracy', label: '?! Fragw.', color: 'text-yellow-300' },
                  { key: 'mistake', label: '? Fehler', color: 'text-orange-400' },
                  { key: 'blunder', label: '?? Patzer', color: 'text-rose-400' }
                ].map((c) => (
                  <div
                    key={c.key}
                    className="p-1.5 rounded-lg bg-stone-900 border border-stone-800"
                  >
                    <div className={`font-bold ${c.color}`}>{c.label}</div>
                    <div className="text-stone-200 font-mono mt-0.5">
                      {gameReview.counts?.w?.[c.key] || 0} /{' '}
                      {gameReview.counts?.b?.[c.key] || 0}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PARTIEN-ARCHIV (Letzte 15 analysierte Partien inkl. Eröffnung) */}
          {seasonReport && (
            <div className="p-3.5 rounded-xl bg-gradient-to-br from-cyan-950/35 via-stone-950 to-stone-950 border border-cyan-500/40 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-extrabold text-cyan-300 flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4" /> Saison-Report (letzte {seasonReport.count} Partien)
                  {prevAvgAcc !== null && (
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${seasonReport.avgAcc - prevAvgAcc >= 0 ? 'bg-emerald-950/70 text-emerald-300' : 'bg-rose-950/70 text-rose-300'}`}>
                      <TrendingUp className="w-3 h-3 inline mr-0.5" />{seasonReport.avgAcc - prevAvgAcc >= 0 ? '+' : ''}{seasonReport.avgAcc - prevAvgAcc}% vs. Vor-10
                    </span>
                  )}
                </span>
                <span className="px-2 py-0.5 rounded bg-stone-900 border border-stone-700 font-mono font-bold text-emerald-300">
                  Ø {seasonReport.avgAcc}%{seasonReport.whiteAvg !== null ? ` • ⬜ ${seasonReport.whiteAvg}%` : ''}{seasonReport.blackAvg !== null ? ` • ⬛ ${seasonReport.blackAvg}%` : ''}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1 text-[10px]">
                {[{ id: 'all', label: 'Alle Tempi' }, { id: 'bullet', label: 'Bullet' }, { id: 'blitz', label: 'Blitz' }, { id: 'rapid', label: 'Rapid' }, { id: 'classical', label: 'Klassisch' }].map((tc) => (
                  <button key={tc.id} onClick={() => setTimeClassFilter(tc.id)} className={`px-2 py-0.5 rounded font-bold cursor-pointer ${timeClassFilter === tc.id ? 'bg-cyan-500 text-stone-950' : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'}`}>
                    {tc.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
                <div className="p-2 rounded-lg bg-stone-900 border border-stone-800"><div className="text-stone-400">Eröffnung</div><div className="font-extrabold text-sky-300">{seasonReport.phase.opening} Fehler</div></div>
                <div className="p-2 rounded-lg bg-stone-900 border border-stone-800"><div className="text-stone-400">Mittelspiel</div><div className="font-extrabold text-amber-300">{seasonReport.phase.midgame} Fehler</div></div>
                <div className="p-2 rounded-lg bg-stone-900 border border-stone-800"><div className="text-stone-400">Endspiel</div><div className="font-extrabold text-rose-400">{seasonReport.phase.endgame} Fehler</div></div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] bg-stone-900/80 border border-stone-800 rounded-lg px-2.5 py-2">
                <span className="text-stone-200">
                  Größter Hebel: <strong className="text-amber-300">{seasonReport.worstPhase.label}</strong>
                  {seasonReport.clockGames > 0 && (<> • Zeitnot (&le;60s): <strong className="text-rose-300">{seasonReport.ttErrs}/{seasonReport.totClkErrs}</strong> Fehler</>)}
                </span>
                {onOpenBookChapter && (
                  <button onClick={() => onOpenBookChapter(seasonReport.worstPhase.chId)} className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold cursor-pointer shrink-0">
                    Im Buch nachlesen →
                  </button>
                )}
              </div>
              {(seasonReport.winningChances > 0 || seasonReport.toughPositions > 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-between">
                    <span className="text-stone-400">Vorteils-Verwertung (&ge;+2.5):</span>
                    <strong className="text-emerald-300 font-mono">
                      {seasonReport.winningChances > 0 ? `${seasonReport.convertedWins}/${seasonReport.winningChances} (${Math.round((seasonReport.convertedWins / seasonReport.winningChances) * 100)}%)` : '—'}
                    </strong>
                  </div>
                  <div className="p-2 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-between">
                    <span className="text-stone-400">Comeback-Quote (&le;-2.5):</span>
                    <strong className="text-sky-300 font-mono">
                      {seasonReport.toughPositions > 0 ? `${seasonReport.savedGames}/${seasonReport.toughPositions} (${Math.round((seasonReport.savedGames / seasonReport.toughPositions) * 100)}%)` : '—'}
                    </strong>
                  </div>
                </div>
              )}

              {seasonReport.reasonBreakdown?.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    Dein Fehler-Ursachen-Profil (Warum verlierst du Punkte?):
                  </div>
                  <div className="space-y-1">
                    {seasonReport.reasonBreakdown.map((rb) => (
                      <div key={rb.code} className="flex items-center gap-2 text-[11px]">
                        <span className={`w-40 truncate font-semibold ${rb.color}`}>{rb.label}</span>
                        <div className="flex-1 h-2 rounded-full bg-stone-900 overflow-hidden border border-stone-800">
                          <div style={{ width: `${rb.pct}%` }} className={`h-full ${rb.bar}`} />
                        </div>
                        <span className="w-14 text-right font-mono text-stone-300">{rb.pct}% ({rb.count})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {seasonReport.topOpenings.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Häufigste Eröffnungen / Fehler-Hotspots:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {seasonReport.topOpenings.map((op) => (
                      <div key={op.key} className="px-2.5 py-1 rounded-lg bg-stone-900 border border-stone-700 flex items-center gap-2 text-[11px]">
                        <span className="text-stone-100 font-semibold">{op.eco ? `${op.eco} ` : ''}{op.name} ({op.games}× • {op.errs} F.)</span>
                        {op.drillPackId && onOpenOpeningPack && (
                          <button onClick={() => onOpenOpeningPack(op.drillPackId)} className="text-emerald-300 hover:text-emerald-200 font-extrabold underline cursor-pointer">Üben</button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="p-3 rounded-xl bg-stone-950 border border-purple-500/35 space-y-2.5">
            <button onClick={() => setScoutOpen((o) => !o)} className="w-full flex items-center justify-between text-xs font-extrabold text-purple-300 cursor-pointer">
              <span className="flex items-center gap-1.5"><Radar className="w-4 h-4" /> Gegner scouten (Turnier-Vorbereitung • Letzte 20 Partien)</span>
              <span className="text-[11px] text-stone-400">{scoutOpen ? 'Einklappen' : 'Öffnen'}</span>
            </button>
            {scoutOpen && (
              <div className="space-y-2.5 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  <button onClick={() => setScoutPlatform('chesscom')} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${scoutPlatform === 'chesscom' ? 'bg-emerald-600 text-white' : 'bg-stone-900 text-stone-400 border border-stone-700'}`}>Chess.com</button>
                  <button onClick={() => setScoutPlatform('lichess')} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${scoutPlatform === 'lichess' ? 'bg-stone-100 text-stone-950' : 'bg-stone-900 text-stone-400 border border-stone-700'}`}>Lichess</button>
                  <input type="text" value={scoutUser} onChange={(e) => setScoutUser(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleRunScout()} placeholder="Gegner-Username..." className="flex-1 min-w-[130px] rounded-lg bg-stone-900 border border-stone-700 px-2.5 py-1 text-xs text-stone-100" />
                  <button onClick={handleRunScout} disabled={scoutLoading} className="px-3 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold text-xs cursor-pointer">{scoutLoading ? 'Scoutet…' : 'Scouten'}</button>
                </div>
                {scoutErr && <div className="text-[11px] text-rose-300 font-semibold">{scoutErr}</div>}
                {scoutResult && (
                  <div className="space-y-2 text-[11px]">
                    <div className="p-2 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-between">
                      <span className="font-bold text-white">{scoutResult.username} ({scoutResult.platform})</span>
                      <span className="font-mono text-stone-300">{scoutResult.gamesAnalyzed} Partien • +{scoutResult.record.wins} ={scoutResult.record.draws} -{scoutResult.record.losses}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[{ title: '⬜ Spielt mit Weiß', list: scoutResult.asWhite }, { title: '⬛ Spielt mit Schwarz', list: scoutResult.asBlack }].map((col) => (
                        <div key={col.title} className="p-2.5 rounded-lg bg-stone-900/80 border border-stone-800 space-y-1.5">
                          <div className="font-bold text-amber-300">{col.title}</div>
                          {col.list.length === 0 ? <div className="text-stone-500">Keine Partien</div> : col.list.map((op) => (
                            <div key={op.key} className="flex items-center justify-between gap-1">
                              <span className="text-stone-200 truncate">{op.eco ? `${op.eco} ` : ''}{op.name} ({op.games}×, {op.scorePct}%)</span>
                              {op.packId && onOpenOpeningPack && <button onClick={() => onOpenOpeningPack(op.packId)} className="text-emerald-300 hover:underline font-bold shrink-0 cursor-pointer">Kontern</button>}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {gameArchive.length > 1 && (
            <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-bold text-stone-300 flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-amber-400" /> Partien-Archiv ({visibleArchive.length}/{gameArchive.length})
                </div>
                {gameArchive.length >= 4 && (
                  <input type="text" value={archiveSearch} onChange={(e) => setArchiveSearch(e.target.value)} placeholder="Gegner / Eröffnung filtern..." className="rounded-lg bg-stone-900 border border-stone-700 px-2 py-0.5 text-[11px] text-stone-100 w-44" />
                )}
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {visibleArchive.map((arch) => (
                  <button
                    key={arch.id}
                    onClick={() => onLoadArchivedReview(arch)}
                    className={`shrink-0 px-2.5 py-1.5 rounded-lg border text-left text-[11px] cursor-pointer ${
                      arch.id === gameReview?.id
                        ? 'bg-cyan-950/50 border-cyan-500 text-white font-bold'
                        : 'bg-stone-900 border-stone-800 text-stone-400 hover:border-stone-700'
                    }`}
                  >
                    <div>
                      {arch.whiteName} vs. {arch.blackName} ({arch.whiteAccuracy}%)
                    </div>
                    {arch.opening?.name && (
                      <div className="text-[10px] text-amber-300/80 font-normal truncate max-w-[190px]">
                        {arch.opening.eco ? `${arch.opening.eco} • ` : ''}
                        {arch.opening.name}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PATZER-AUFGABEN (mit SRS-Fälligkeitsfilter) */}
          {blunderPuzzles.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-cyan-300 text-[11px]">Eigene Patzer-Aufgaben (SRS: {visibleBlunders.length}/{blunderPuzzles.length})</span>
                <button onClick={() => setOnlyDueBlunders((d) => !d)} className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer ${onlyDueBlunders ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-stone-900 border-stone-700 text-stone-400'}`}>
                  {onlyDueBlunders ? 'Filter: Nur fällige' : 'Alle anzeigen'}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                {visibleBlunders.map((bp) => (
                  <div
                    key={bp.id}
                    className={`p-2.5 rounded-xl border flex items-start justify-between gap-2 ${
                      bp.id === currentBlunderPuzzle?.id
                        ? 'bg-cyan-950/40 border-cyan-500 text-white'
                        : 'bg-stone-950 border-stone-800 text-stone-300'
                    }`}
                  >
                    <button
                      onClick={() => setSelectedBlunderId(bp.id)}
                      className="text-left flex-1 font-semibold line-clamp-2 cursor-pointer"
                    >
                      {bp.title}
                    </button>
                    <button
                      onClick={() => onDeleteBlunder(bp.id)}
                      className="text-stone-500 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              {currentBlunderPuzzle && (
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-200 flex flex-wrap items-center justify-between gap-2">
                  <span className="flex-1">{currentBlunderPuzzle.explanation}</span>
                  {onSparFromCurrentPosition && (
                    <button
                      onClick={() =>
                        onSparFromCurrentPosition(
                          currentBlunderPuzzle.title || 'Patzer aus eigener Partie'
                        )
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <Swords className="w-3.5 h-3.5" />
                      Ab hier sparren
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      ) : pgnSubTab === 'analysis' ? (
        <div className="space-y-4 text-xs">
          {!gameReview ? (
            <div className="p-6 rounded-xl bg-stone-950 border border-stone-800 text-center space-y-2 text-stone-400">
              <p>
                Importiere oder scanne zuerst unter „Import &amp; Patzer“ eine eigene Partie, um sie hier Zug für Zug inkl. Eröffnung &amp; Buchzügen durchzuverfolgen.
              </p>
              <button
                onClick={() => setPgnSubTab('blunders')}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white font-bold cursor-pointer"
              >
                Zur Partie-Eingabe
              </button>
            </div>
          ) : (
            <>
              {/* Eröffnungs-Banner direkt im Analysebrett */}
              {renderOpeningCard(true)}

              {gameReview.coachMoments?.length > 0 && onStartCoachTour && (
                <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-950/50 via-stone-950 to-amber-950/35 border border-indigo-500/45 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-extrabold text-indigo-200 flex items-center gap-1.5 text-xs">
                      <GraduationCap className="w-4 h-4 text-amber-400" />
                      Geführter Coach-Durchgang ({gameReview.coachMoments.length} Wendepunkte)
                    </span>
                    {coachTourIndex === null ? (
                      <button onClick={() => onStartCoachTour(0)} className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-[11px] cursor-pointer">
                        Tour starten →
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button disabled={coachTourIndex <= 0} onClick={() => onStepCoachTour(coachTourIndex - 1)} className="px-2 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-35 text-stone-200 font-bold text-[11px] cursor-pointer">← Zurück</button>
                        <span className="px-2 py-0.5 rounded bg-stone-900 border border-stone-700 font-mono text-[11px] text-amber-300 font-bold">{coachTourIndex + 1} / {gameReview.coachMoments.length}</span>
                        <button disabled={coachTourIndex >= gameReview.coachMoments.length - 1} onClick={() => onStepCoachTour(coachTourIndex + 1)} className="px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-35 text-white font-bold text-[11px] cursor-pointer">Weiter →</button>
                        <button onClick={onCloseCoachTour} className="px-2 py-1 rounded-lg bg-stone-900 border border-stone-700 text-stone-400 hover:text-white text-[11px] cursor-pointer">Ende</button>
                      </div>
                    )}
                  </div>
                  {coachTourIndex !== null && gameReview.coachMoments[coachTourIndex] && (
                    <div className="text-[11px] text-indigo-100 flex flex-wrap items-center justify-between gap-2 bg-stone-900/75 rounded-lg px-2.5 py-1.5 border border-indigo-500/30">
                      <span>
                        <strong className="text-amber-300">{gameReview.coachMoments[coachTourIndex].label}:</strong>{' '}
                        Zug {Math.ceil(gameReview.coachMoments[coachTourIndex].ply / 2)} ({gameReview.timeline[gameReview.coachMoments[coachTourIndex].ply]?.san})
                        {gameReview.coachMoments[coachTourIndex].activeSolve && !keyMomentResult ? ' — Finde erst selbst den besseren Zug auf dem Brett!' : ''}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* SCHLÜSSELMOMENTE-MODUS (Key Moments: Fehler selbst besser spielen!) */}
              {keyMoments && keyMoments.length > 0 && (
                <div className="p-3 rounded-xl bg-gradient-to-br from-rose-950/35 to-stone-950 border border-rose-500/40 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-extrabold text-rose-300 flex items-center gap-1.5">
                      <Target className="w-4 h-4" />
                      Schlüsselmomente ({keyMoments.length}) – Finde den besseren Zug!
                    </span>
                    {activeKeyMoment && onCloseKeyMoment && (
                      <button
                        onClick={onCloseKeyMoment}
                        className="text-[11px] text-stone-400 hover:text-white underline cursor-pointer"
                      >
                        Beenden
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {keyMoments.map((km, idx) => {
                      const isCur = activeKeyMoment?.ply === km.ply;
                      return (
                        <button
                          key={km.ply}
                          onClick={() => onStartKeyMoment && onStartKeyMoment(km)}
                          className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold border cursor-pointer transition ${
                            isCur
                              ? 'bg-rose-600 border-rose-400 text-white shadow'
                              : 'bg-stone-900 hover:bg-stone-800 border-stone-700 text-rose-200'
                          }`}
                        >
                          #{idx + 1} Zug {km.moveNum} ({km.san}
                          {km.classification === 'blunder' ? '??' : '?'})
                        </button>
                      );
                    })}
                  </div>

                  {activeKeyMoment && (
                    <div className="p-2.5 rounded-lg bg-stone-900/90 border border-stone-800 space-y-2">
                      {!keyMomentResult ? (
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-stone-200 text-[11px]">
                            In deiner Partie hast du hier{' '}
                            <strong className="text-rose-400">{activeKeyMoment.san}</strong>{' '}
                            gespielt (-{activeKeyMoment.drop}). Ziehe jetzt auf dem Brett den besseren Zug!
                          </span>
                          <button
                            onClick={onRevealKeyMoment}
                            className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-[11px] shrink-0 cursor-pointer"
                          >
                            Vergleich zeigen (Rot vs. Grün)
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span
                            className={
                              keyMomentResult.solved
                                ? 'text-emerald-300 font-bold'
                                : 'text-amber-200 font-semibold'
                            }
                          >
                            {keyMomentResult.text} (🔴 Dein Zug: {activeKeyMoment.san} • 🟢 Besser: {activeKeyMoment.bestMove || 'Engine'})
                          </span>
                          {(() => {
                            const curIdx = keyMoments.findIndex((x) => x.ply === activeKeyMoment.ply);
                            const nextKm = curIdx >= 0 ? keyMoments[curIdx + 1] : null;
                            return nextKm ? (
                              <button
                                onClick={() => onStartKeyMoment(nextKm)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold shrink-0 cursor-pointer"
                              >
                                Nächster Moment →
                              </button>
                            ) : null;
                          })()}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-white flex flex-wrap items-center gap-2">
                      <span>{gameReview.whiteName} vs. {gameReview.blackName}</span>
                      {activePoint?.clockSec !== null && activePoint?.clockSec !== undefined && (
                        <span className="px-2 py-0.5 rounded bg-stone-900 border border-stone-700 text-[10px] font-mono text-amber-300 inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {formatClockSec(activePoint.clockSec)}{activePoint.timeSpentSec !== null && activePoint.timeSpentSec !== undefined ? ` (-${activePoint.timeSpentSec}s)` : ''}
                        </span>
                      )}
                    </div>
                    {activePoint?.openingLabel && (
                      <div className="text-[11px] text-amber-300/90 mt-0.5">
                        📖 Theorie-Stellung: {activePoint.openingLabel}
                      </div>
                    )}
                  </div>
                  {activeReviewPly > 0 &&
                    activePoint &&
                    (() => {
                      const pt = activePoint;
                      const meta =
                        MOVE_CLASS_META[pt.classification] ||
                        MOVE_CLASS_META.good;
                      const showBetter =
                        pt.bestMove &&
                        pt.bestMove !== pt.san &&
                        ['inaccuracy', 'mistake', 'blunder'].includes(
                          pt.classification
                        );
                      return (
                        <span
                          className={`px-2.5 py-0.5 rounded-lg border font-extrabold ${meta.badgeClass}`}
                        >
                          {meta.symbol} {meta.label} ({pt.san})
                          {showBetter ? ` • Besser: ${pt.bestMove}` : ''}
                        </span>
                      );
                    })()}
                </div>

                {activePoint && (
                  <div className="space-y-2">
                    {activePoint.errorReason && (
                      <div className="p-2.5 rounded-xl bg-rose-950/35 border border-rose-500/40 space-y-1.5 text-[11px]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-extrabold text-rose-300">Warum? • {activePoint.errorReason.badge}</span>
                          {activePoint.refutationPv?.length > 0 && (
                            <span className="font-mono text-[10px] text-rose-200/90">Widerlegung: {activePoint.refutationPv.slice(0, 4).join(' ')}</span>
                          )}
                        </div>
                        <p className="text-stone-200 leading-relaxed">{activePoint.errorReason.detail}</p>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeReviewPly > 0 && ['inaccuracy', 'mistake', 'blunder'].includes(activePoint.classification) && onPlayRefutationLine && (
                        <button onClick={() => onPlayRefutationLine(activePoint)} disabled={isPlayingLine} className="px-2.5 py-1.5 rounded-lg bg-rose-600/25 hover:bg-rose-600/40 border border-rose-500/50 text-rose-200 font-bold text-[11px] flex items-center gap-1 cursor-pointer disabled:opacity-50">
                          <Play className="w-3.5 h-3.5" /> {isPlayingLine ? 'Spielt ab…' : 'Widerlegung abspielen'}
                        </button>
                      )}
                      {activeReviewPly > 0 && activePoint.bestMove && activePoint.bestMove !== activePoint.san && onPlayBestLine && (
                        <button onClick={() => onPlayBestLine(activePoint)} disabled={isPlayingLine} className="px-2.5 py-1.5 rounded-lg bg-emerald-600/25 hover:bg-emerald-600/40 border border-emerald-500/50 text-emerald-200 font-bold text-[11px] flex items-center gap-1 cursor-pointer disabled:opacity-50">
                          <Play className="w-3.5 h-3.5" /> Beste Idee ({activePoint.bestMove})
                        </button>
                      )}
                      {onCheckOpponentThreat && (
                        <button
                          onClick={opponentThreat ? onClearOpponentThreat : onCheckOpponentThreat}
                          disabled={isCheckingThreat}
                          className={`px-2.5 py-1.5 rounded-lg border font-bold text-[11px] flex items-center gap-1 cursor-pointer disabled:opacity-50 ${opponentThreat ? 'bg-red-600 border-red-400 text-white' : 'bg-stone-900 hover:bg-stone-800 border-stone-700 text-amber-300'}`}
                          title="Nullzug-Check: Zeigt mit rotem Pfeil, was der Gegner droht, wenn er jetzt dran wäre!"
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                          {isCheckingThreat ? 'Prüft Drohung…' : opponentThreat ? `Drohung: ${opponentThreat.san} (×)` : 'Was droht der Gegner?'}
                        </button>
                      )}
                      {onSparFromAnalysisPos && (
                        <button
                          onClick={() => onSparFromAnalysisPos(`Partie-Moment Zug ${activePoint.moveNum || 1} (${gameReview.whiteName} vs. ${gameReview.blackName})`)}
                          className="px-2.5 py-1.5 rounded-lg bg-sky-600/20 hover:bg-sky-600/35 border border-sky-500/45 text-sky-200 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                        >
                          <Swords className="w-3.5 h-3.5" /> Ab hier sparren
                        </button>
                      )}
                    </div>

                    {opponentThreat && (
                      <div className="p-2 rounded-lg bg-red-950/50 border border-red-500/50 text-[11px] text-red-100 flex flex-wrap items-center justify-between gap-2">
                        <span>
                          🔴 <strong>Gegner-Drohung (Prophylaxe!):</strong>{' '}
                          <span className="font-mono font-bold text-amber-300">{(opponentThreat.pvSans || [opponentThreat.san]).slice(0, 4).join(' ')}</span>
                        </span>
                        <span className="text-[10px] text-red-300">Roter Pfeil auf dem Brett</span>
                      </div>
                    )}

                    {gameReview.outOfBookPly && activeReviewPly === gameReview.outOfBookPly && onSaveOpeningGap && (
                      <div className="p-2.5 rounded-xl bg-sky-950/40 border border-sky-500/45 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="text-sky-100 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                          <span><strong>Out of Book (Zug {activePoint.moveNum}):</strong> Erste Abweichung von der Theorie!</span>
                        </span>
                        <button onClick={() => onSaveOpeningGap(gameReview, activeReviewPly)} className="px-2.5 py-1 rounded-lg bg-sky-500 hover:bg-sky-400 text-stone-950 font-extrabold flex items-center gap-1 cursor-pointer shrink-0">
                          <PlusCircle className="w-3.5 h-3.5" /> Als Drill ins Repertoire speichern
                        </button>
                        {gapSaveNotice && <div className="w-full text-emerald-300 font-semibold">{gapSaveNotice}</div>}
                      </div>
                    )}
                  </div>
                )}

                {/* Bekannte Buch-Fortsetzungen ab dieser Stellung */}
                {!isExploringAnalysis && activePoint?.bookMoves?.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-amber-950/30 border border-amber-800/40">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-amber-300">
                        📖 Buchzüge hier:
                      </span>
                      {activePoint.bookMoves.map((san) => (
                        <button
                          key={san}
                          onClick={() => onPlayBookContinuation && onPlayBookContinuation(san)}
                          className="px-2 py-0.5 rounded bg-stone-900 hover:bg-amber-500/20 border border-amber-700/50 text-amber-200 font-mono font-bold text-[11px] cursor-pointer"
                          title={`Buchzug ${san} auf dem Brett ausprobieren`}
                        >
                          {san}
                        </button>
                      ))}
                    </div>
                    {setShowBookArrows && (
                      <button
                        onClick={() => setShowBookArrows((s) => !s)}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer border ${
                          showBookArrows
                            ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                            : 'bg-stone-900 border-stone-700 text-stone-400'
                        }`}
                      >
                        <Eye className="w-3 h-3" />
                        Buch-Pfeile: {showBookArrows ? 'AN' : 'AUS'}
                      </button>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => jumpToReviewPly(0)}
                      className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 cursor-pointer"
                    >
                      <ChevronsLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        jumpToReviewPly((activeReviewPly || 0) - 1)
                      }
                      className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-2 font-mono text-stone-300">
                      Zug {activeReviewPly || 0} /{' '}
                      {gameReview.timeline.length - 1}
                    </span>
                    <button
                      onClick={() =>
                        jumpToReviewPly((activeReviewPly || 0) + 1)
                      }
                      className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        jumpToReviewPly(gameReview.timeline.length - 1)
                      }
                      className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 cursor-pointer"
                    >
                      <ChevronsRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {isExploringAnalysis && (
                      <button
                        onClick={() => jumpToReviewPly(activeReviewPly || 0)}
                        className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold cursor-pointer"
                      >
                        Zurück zur Partie
                      </button>
                    )}
                    {onSparFromCurrentPosition && (
                      <button
                        onClick={() =>
                          onSparFromCurrentPosition(
                            `${gameReview.whiteName} vs. ${gameReview.blackName} (Zug ${
                              activePoint?.moveNum || 1
                            })`
                          )
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1 cursor-pointer"
                        title="Aktuelle Stellung direkt gegen Stockfish im Sparring ausspielen"
                      >
                        <Swords className="w-3.5 h-3.5" />
                        Ab hier sparren
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Offline-Prinzipien-Erklärung (wenn außerhalb des Buchs) */}
              {analysisPrinciples && activeReviewPly > 0 && !activePoint?.isBook && (
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-amber-300 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5" />
                      Stellungs-Diagnose
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-stone-900 border border-stone-700 text-cyan-300">
                      {analysisPrinciples.verdictBadge}
                    </span>
                  </div>
                  <ul className="space-y-1 text-[11px] text-stone-300 leading-relaxed">
                    {analysisPrinciples.strategicInsights.slice(0, 2).map((tip, i) => (
                      <li key={i}>• {tip}</li>
                    ))}
                    {analysisPrinciples.tacticalWarnings.slice(0, 1).map((w, i) => (
                      <li key={`w-${i}`} className="text-amber-200 flex items-start gap-1">
                        <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5 text-amber-400" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
                <div className="text-[11px] text-stone-400">
                  Komplette Partie ({gameReview.timeline.length - 1} Halbzüge) • 📖 = Buchzug • Pfeiltasten ← / →
                </div>
                <div className="max-h-72 overflow-y-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {gameReview.timeline.slice(1).map((pt) => {
                      const meta =
                        MOVE_CLASS_META[pt.classification] ||
                        MOVE_CLASS_META.good;
                      const isAct =
                        activeReviewPly === pt.ply && !isExploringAnalysis;
                      const showSym = [
                        'book',
                        'brilliant',
                        'great',
                        'inaccuracy',
                        'mistake',
                        'blunder'
                      ].includes(pt.classification);
                      return (
                        <button
                          key={pt.ply}
                          onClick={() => jumpToReviewPly(pt.ply)}
                          className={`px-2 py-1 rounded-lg font-mono text-xs border transition flex items-center gap-1 cursor-pointer ${
                            isAct
                              ? 'bg-emerald-600 border-emerald-400 text-white font-bold shadow'
                              : showSym
                              ? `${meta.badgeClass}`
                              : 'bg-stone-900 border-stone-800 text-stone-300 hover:border-stone-600'
                          }`}
                        >
                          {pt.color === 'w' && (
                            <span className="opacity-60">{pt.moveNum}.</span>
                          )}
                          <span>{pt.san}</span>
                          {showSym && (
                            <span className="font-extrabold">
                              {meta.symbol}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <button
            onClick={() => setShowPgnModal(true)}
            className="px-3 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-4 h-4" />+ Lichess-Studie (.pgn) importieren
          </button>
          {customPgnLessons.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {customPgnLessons.map((l) => (
                <div
                  key={l.id}
                  className={`p-2.5 rounded-xl border flex justify-between gap-2 ${
                    l.id === currentPgnLesson?.id
                      ? 'bg-amber-950/40 border-amber-500 text-white'
                      : 'bg-stone-950 border-stone-800 text-stone-300'
                  }`}
                >
                  <button
                    onClick={() => setSelectedPgnId(l.id)}
                    className="text-left flex-1 font-semibold cursor-pointer"
                  >
                    {l.title}
                  </button>
                  <button
                    onClick={() => onDeletePgnLesson(l.id)}
                    className="text-stone-500 hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
});

OwnGamesPanel.displayName = 'OwnGamesPanel';
export default OwnGamesPanel;
