import React, { memo } from 'react';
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
  History
} from 'lucide-react';
import { MOVE_CLASS_META } from '../utils/gameBlunderScanner';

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
  return (
    <div className="salon-card rounded-2xl p-5 space-y-4">
      <div className="grid grid-cols-3 gap-1.5 border-b border-stone-800 pb-3">
        <button
          onClick={() => setPgnSubTab('blunders')}
          className={`py-2 px-2 rounded-xl text-xs font-bold transition ${
            pgnSubTab === 'blunders'
              ? 'bg-cyan-600 text-white shadow'
              : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
          }`}
        >
          🔍 Import & Patzer ({blunderPuzzles.length})
        </button>
        <button
          onClick={() => setPgnSubTab('analysis')}
          className={`py-2 px-2 rounded-xl text-xs font-bold transition ${
            pgnSubTab === 'analysis'
              ? 'bg-emerald-600 text-white shadow'
              : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
          }`}
        >
          📊 Analysebrett
        </button>
        <button
          onClick={() => setPgnSubTab('studies')}
          className={`py-2 px-2 rounded-xl text-xs font-bold transition ${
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
                  className={`px-2.5 py-1 rounded-lg font-bold ${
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
                className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold"
              >
                {isFetchingGames ? 'Lädt…' : 'Partien laden'}
              </button>
            </div>
            {fetchError && (
              <div className="p-2 rounded-lg bg-rose-950/60 text-rose-200">
                {fetchError}
              </div>
            )}
            {fetchedGames.length > 0 && (
              <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto pt-1">
                {fetchedGames.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => onSelectFetchedGame(g)}
                    className="p-2 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 flex items-center justify-between gap-2 text-left"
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
                  className={`px-2 py-0.5 rounded font-bold ${
                    scanSide === 'white'
                      ? 'bg-stone-100 text-stone-950'
                      : 'bg-stone-800 text-stone-300'
                  }`}
                >
                  Weiß
                </button>
                <button
                  onClick={() => setScanSide('black')}
                  className={`px-2 py-0.5 rounded font-bold ${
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
                className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-bold flex items-center gap-1.5"
              >
                <Cpu className="w-3.5 h-3.5" />
                Mit Stockfish tief analysieren (Genau)
              </button>
              <button
                onClick={onFastScan}
                disabled={Boolean(deepScanProgress)}
                className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold flex items-center gap-1.5"
              >
                <Search className="w-3.5 h-3.5" />
                Sofort-Scan (1s)
              </button>
            </div>
          </div>

          {/* GAME REVIEW + EVAL-GRAPH */}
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

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-center text-[11px]">
                {[
                  { key: 'brilliant', label: '!! Brillant', color: 'text-teal-300' },
                  { key: 'great', label: '! Großartig', color: 'text-sky-300' },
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

          {/* PARTIEN-ARCHIV (Letzte 15 analysierte Partien) */}
          {gameArchive.length > 1 && (
            <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
              <div className="font-bold text-stone-300 flex items-center gap-1.5">
                <History className="w-3.5 h-3.5 text-amber-400" />
                Partien-Archiv ({gameArchive.length})
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {gameArchive.map((arch) => (
                  <button
                    key={arch.id}
                    onClick={() => onLoadArchivedReview(arch)}
                    className={`shrink-0 px-2.5 py-1.5 rounded-lg border text-[11px] ${
                      arch.id === gameReview?.id
                        ? 'bg-cyan-950/50 border-cyan-500 text-white font-bold'
                        : 'bg-stone-900 border-stone-800 text-stone-400'
                    }`}
                  >
                    {arch.whiteName} vs. {arch.blackName} ({arch.whiteAccuracy}%)
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PATZER-AUFGABEN */}
          {blunderPuzzles.length > 0 && (
            <div className="space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                {blunderPuzzles.map((bp) => (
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
                      className="text-left flex-1 font-semibold line-clamp-2"
                    >
                      {bp.title}
                    </button>
                    <button
                      onClick={() => onDeleteBlunder(bp.id)}
                      className="text-stone-500 hover:text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              {currentBlunderPuzzle && (
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-200">
                  {currentBlunderPuzzle.explanation}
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
                Importiere oder scanne zuerst unter „Import & Patzer“ eine eigene Partie, um sie hier Zug für Zug durchzuverfolgen.
              </p>
              <button
                onClick={() => setPgnSubTab('blunders')}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white font-bold"
              >
                Zur Partie-Eingabe
              </button>
            </div>
          ) : (
            <>
              <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-bold text-white">
                    {gameReview.whiteName} vs. {gameReview.blackName}
                  </div>
                  {activeReviewPly > 0 &&
                    gameReview.timeline[activeReviewPly] &&
                    (() => {
                      const pt = gameReview.timeline[activeReviewPly];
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

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => jumpToReviewPly(0)}
                      className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200"
                    >
                      <ChevronsLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        jumpToReviewPly((activeReviewPly || 0) - 1)
                      }
                      className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200"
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
                      className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        jumpToReviewPly(gameReview.timeline.length - 1)
                      }
                      className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200"
                    >
                      <ChevronsRight className="w-4 h-4" />
                    </button>
                  </div>

                  {isExploringAnalysis && (
                    <button
                      onClick={() => jumpToReviewPly(activeReviewPly || 0)}
                      className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold"
                    >
                      Zurück zur Partie
                    </button>
                  )}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
                <div className="text-[11px] text-stone-400">
                  Komplette Partie ({gameReview.timeline.length - 1} Halbzüge) •
                  Pfeiltasten ← / → oder direkt auf dem Brett ziehen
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
                          className={`px-2 py-1 rounded-lg font-mono text-xs border transition flex items-center gap-1 ${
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
            className="px-3 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold flex items-center gap-1.5"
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
                    className="text-left flex-1 font-semibold"
                  >
                    {l.title}
                  </button>
                  <button
                    onClick={() => onDeletePgnLesson(l.id)}
                    className="text-stone-500 hover:text-rose-400"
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
