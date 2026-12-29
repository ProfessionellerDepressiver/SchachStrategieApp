import React, { useState, useEffect, useMemo, useRef, useCallback, lazy, Suspense } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { BookOpen, RotateCcw, Undo2, Eye, EyeOff, Volume2, VolumeX, Compass, Repeat, Layers, Search, X, Target, Play, Swords } from 'lucide-react';
import {
  playChessSound,
  THEORY_ARROW_COLORS,
  MASTER_GAME_ARROW_COLOR,
  ENGINE_ARROW_COLOR
} from './utils/audioAndFen';
import {
  runOfflineEngine,
  createStockfishWorker,
  analyzePositionPrinciples
} from './engine/chessEngine';
import {
  OPENING_CATALOG,
  ATLAS_CATEGORIES,
  buildOpeningTree,
  findMatchingDrillPackId
} from './data/theoryData';
import SmartInfoPanel from './components/SmartInfoPanel';
import { getBoardTheme } from '../utils/boardThemes';
import { getReputationBadgeStyle, formatEngineEval, getEvalWhitePercent } from './utils/uiHelpers';

const OpeningDrillView = lazy(() => import('./components/OpeningDrillView'));

const EMPTY_ARROWS = [];

const createLastMoveSquares = (move) =>
  move
    ? {
        [move.from]: { backgroundColor: 'rgba(245, 158, 11, 0.28)' },
        [move.to]: { backgroundColor: 'rgba(245, 158, 11, 0.45)' }
      }
    : {};

export default function OpeningsWorkspace({ boardThemeId = 'walnut', isOffline = false, launchRequest = null, onLaunchConsumed = null, onStartSparringFromPosition = null }) {
  const [appMode, setAppMode] = useState('explore'); // 'explore' | 'drill'
  const [exploreStartFen, setExploreStartFen] = useState(null);
  const [game, setGame] = useState(() => new Chess());
  const fen = useMemo(() => game.fen(), [game]);
  const [moveHistory, setMoveHistory] = useState([]);
  const [boardOrientation, setBoardOrientation] = useState('white');
  const [showArrows, setShowArrows] = useState(true);
  const [muted, setMuted] = useState(false);
  const boardTheme = getBoardTheme(boardThemeId);

  const [selectedSquare, setSelectedSquare] = useState(null);
  const [optionSquares, setOptionSquares] = useState({});
  const [lastMoveSquares, setLastMoveSquares] = useState({});

  const [activeMasterGame, setActiveMasterGame] = useState(null);
  const [masterGameIndex, setMasterGameIndex] = useState(0);
  const [masterMoveNotice, setMasterMoveNotice] = useState(null);

  const [isAtlasOpen, setIsAtlasOpen] = useState(false);
  const [atlasCategory, setAtlasCategory] = useState('Alle');
  const [atlasSearch, setAtlasSearch] = useState('');

  // Engine & Connectivity State (isOffline kommt vom Haupt-Header)
  const [stockfishStatus, setStockfishStatus] = useState('initializing'); // 'initializing' | 'ready' | 'offline-fallback'
  const [engineResult, setEngineResult] = useState(null);
  const [drillAnalysisFen, setDrillAnalysisFen] = useState(null);

  const boardContainerRef = useRef(null);
  const [boardWidth, setBoardWidth] = useState(500);
  const stockfishHandleRef = useRef(null);
  const activeSearchFenRef = useRef('');
  const lastEngineEmitRef = useRef({ fen: '', time: 0, depth: 0 });
  const [requestedDrillPackId, setRequestedDrillPackId] = useState(null);

  // Build opening tree once
  const openingTree = useMemo(() => buildOpeningTree(), []);

  // Resolve current node inside opening tree (only from standard starting position)
  const currentNode = useMemo(() => {
    if (exploreStartFen) return null;
    let node = openingTree;
    for (const san of moveHistory) {
      if (node?.children?.[san]) {
        node = node.children[san];
      } else {
        return null;
      }
    }
    return node;
  }, [openingTree, moveHistory, exploreStartFen]);



  // Initialize Stockfish UCI Web Worker with graceful offline fallback
  useEffect(() => {
    let cancelled = false;

    const initEngine = async () => {
      try {
        const handle = await createStockfishWorker();
        if (cancelled) {
          if (handle) handle.cleanup();
          return;
        }
        if (!handle) {
          setStockfishStatus('offline-fallback');
          return;
        }

        stockfishHandleRef.current = handle;

        handle.worker.onmessage = (event) => {
          const line = typeof event.data === 'string' ? event.data : '';
          if (!line) return;

          if (line.startsWith('SF_LOAD_ERROR:')) {
            setStockfishStatus('offline-fallback');
            return;
          }
          if (line === 'uciok') {
            setStockfishStatus('ready');
            return;
          }

          if (line.startsWith('info ') && line.includes(' pv ') && line.includes(' score ')) {
            const searchFen = activeSearchFenRef.current;
            if (!searchFen) return;

            const depthMatch = line.match(/\bdepth\s+(\d+)/);
            const cpMatch = line.match(/\bscore\s+cp\s+(-?\d+)/);
            const mateMatch = line.match(/\bscore\s+mate\s+(-?\d+)/);
            const pvLineMatch = line.match(/\bpv\s+(.+)$/);

            if (!pvLineMatch) return;
            const uciTokens = pvLineMatch[1]
              .trim()
              .split(/\s+/)
              .filter((tok) => /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(tok))
              .slice(0, 6);
            if (uciTokens.length === 0) return;

            const depth = depthMatch ? parseInt(depthMatch[1], 10) : 1;
            const sideMultiplier = searchFen.split(' ')[1] === 'w' ? 1 : -1;

            let evalScore = 0;
            let mateIn = null;
            if (mateMatch) {
              mateIn = parseInt(mateMatch[1], 10) * sideMultiplier;
              evalScore = mateIn >= 0 ? 99.0 : -99.0;
            } else if (cpMatch) {
              evalScore = Number(((parseInt(cpMatch[1], 10) * sideMultiplier) / 100).toFixed(2));
            }

            const uci = uciTokens[0];
            const from = uci.slice(0, 2);
            const to = uci.slice(2, 4);

            let sanMove = uci;
            const pvSan = [];
            try {
              const helper = new Chess(searchFen);
              for (let k = 0; k < uciTokens.length; k++) {
                const tok = uciTokens[k];
                const res = helper.move({
                  from: tok.slice(0, 2),
                  to: tok.slice(2, 4),
                  promotion: tok.length === 5 ? tok[4] : 'q'
                });
                if (!res) break;
                pvSan.push(res.san);
              }
              if (pvSan.length > 0) sanMove = pvSan[0];
            } catch {
              // keep raw uci
            }

            // Drosselung: verhindert 15-20 React-Rerenders pro Sekunde durch schnelle Stockfish-Tiefen
            const nowMs = Date.now();
            const lastEmit = lastEngineEmitRef.current;
            const isNewFen = lastEmit.fen !== searchFen;
            const isFinalOrMate = depth >= 14 || mateIn !== null;
            if (!isNewFen && !isFinalOrMate && depth <= lastEmit.depth) {
              return;
            }
            if (!isNewFen && !isFinalOrMate && depth > 4 && nowMs - lastEmit.time < 160) {
              return;
            }
            lastEngineEmitRef.current = { fen: searchFen, time: nowMs, depth };

            setEngineResult((prev) => {
              if (prev && prev.fen === searchFen && prev.engineName === 'Stockfish' && prev.depth > depth) {
                return prev;
              }
              return {
                fen: searchFen,
                evalScore,
                mateIn,
                bestMove: { from, to, san: sanMove },
                pvSan,
                depth,
                engineName: 'Stockfish'
              };
            });
          }
        };

        handle.worker.onerror = () => {
          setStockfishStatus('offline-fallback');
        };

        handle.worker.postMessage('uci');
      } catch {
        if (!cancelled) setStockfishStatus('offline-fallback');
      }
    };

    initEngine();

    return () => {
      cancelled = true;
      if (stockfishHandleRef.current) {
        stockfishHandleRef.current.cleanup();
        stockfishHandleRef.current = null;
      }
    };
  }, []);

  // Trigger Engine Analysis whenever FEN changes in Explore mode OR inline Drill Analysis
  useEffect(() => {
    const targetFen = appMode === 'explore' ? fen : drillAnalysisFen;
    const workerReady = stockfishStatus === 'ready' && stockfishHandleRef.current?.worker;

    if (!targetFen) {
      activeSearchFenRef.current = '';
      if (workerReady) {
        try {
          stockfishHandleRef.current.worker.postMessage('stop');
        } catch {
          // ignore
        }
      }
      return;
    }

    activeSearchFenRef.current = targetFen;
    let isCancelled = false;

    // Offline-Engine nur sofort starten, wenn Stockfish nicht bereit ist (sonst erst nach 500ms Fallback -> flüssiges UI)
    const fallbackDelayMs = workerReady ? 500 : 40;
    const fallbackTimer = setTimeout(() => {
      if (isCancelled) return;
      if (workerReady && lastEngineEmitRef.current.fen === targetFen && lastEngineEmitRef.current.depth >= 4) {
        return;
      }
      try {
        const res = runOfflineEngine(targetFen);
        if (!isCancelled) {
          setEngineResult((prev) => {
            if (prev && prev.fen === targetFen && prev.engineName === 'Stockfish' && prev.depth >= 4) {
              return prev;
            }
            return { ...res, fen: targetFen };
          });
        }
      } catch {
        // ignore invalid intermediate state
      }
    }, fallbackDelayMs);

    if (workerReady) {
      try {
        stockfishHandleRef.current.worker.postMessage('stop');
        stockfishHandleRef.current.worker.postMessage(`position fen ${targetFen}`);
        stockfishHandleRef.current.worker.postMessage('go depth 14');
      } catch {
        queueMicrotask(() => {
          if (!isCancelled) setStockfishStatus('offline-fallback');
        });
      }
    }

    return () => {
      isCancelled = true;
      clearTimeout(fallbackTimer);
    };
  }, [fen, drillAnalysisFen, stockfishStatus, appMode]);

  // Responsive Chessboard Sizing
  useEffect(() => {
    const updateWidth = () => {
      if (boardContainerRef.current) {
        const containerWidth = boardContainerRef.current.clientWidth;
        setBoardWidth(Math.max(260, Math.min(540, containerWidth)));
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [appMode]);

  // Principle Analysis memo (nur bei freier Stellung im Explore-Modus nötig)
  const principleAnalysis = useMemo(() => {
    if (appMode !== 'explore' || currentNode?.encyclopediaData) return null;
    try {
      return analyzePositionPrinciples(fen, moveHistory, engineResult);
    } catch {
      return null;
    }
  }, [appMode, currentNode, fen, moveHistory, engineResult]);

  // Rebuild chess position helper for undo / reset
  const createExploreBaseGame = useCallback(
    (baseFenOverride = undefined) => {
      const targetFen = baseFenOverride !== undefined ? baseFenOverride : exploreStartFen;
      if (targetFen) {
        try {
          return new Chess(targetFen);
        } catch {
          return new Chess();
        }
      }
      return new Chess();
    },
    [exploreStartFen]
  );

  const applyExplorePosition = useCallback((nextGame, nextHistory, lastMove = null) => {
    setGame(nextGame);
    setMoveHistory(nextHistory);
    setSelectedSquare(null);
    setOptionSquares({});
    setLastMoveSquares(createLastMoveSquares(lastMove));
  }, []);

  // Move execution helper
  const makeMove = useCallback(
    (moveInput) => {
      const nextGame = new Chess(game.fen());
      let result = null;
      try {
        result = nextGame.move(moveInput);
      } catch {
        return false;
      }
      if (!result) return false;

      if (activeMasterGame && masterGameIndex < activeMasterGame.moves.length) {
        const expectedSan = activeMasterGame.moves[masterGameIndex];
        if (result.san === expectedSan) {
          setMasterGameIndex((idx) => idx + 1);
          setMasterMoveNotice(null);
        } else {
          setMasterMoveNotice(
            `Hinweis: Du hast ${result.san} gezogen. In der Meisterpartie folgte ${expectedSan} (roter Pfeil).`
          );
          return false;
        }
      }

      setGame(nextGame);
      setMoveHistory((prev) => [...prev, result.san]);
      setSelectedSquare(null);
      setOptionSquares({});
      setLastMoveSquares(createLastMoveSquares(result));

      if (nextGame.inCheck()) playChessSound('check', muted);
      else playChessSound(result.captured ? 'capture' : 'move', muted);

      return true;
    },
    [game, activeMasterGame, masterGameIndex, muted]
  );

  const handleDrop = useCallback(
    ({ sourceSquare, targetSquare }) => {
      if (!targetSquare) return false;
      return makeMove({ from: sourceSquare, to: targetSquare, promotion: 'q' });
    },
    [makeMove]
  );

  const handleSquareClick = useCallback(
    ({ square }) => {
      if (selectedSquare === square) {
        setSelectedSquare(null);
        setOptionSquares({});
        return;
      }
      if (selectedSquare) {
        const moved = makeMove({ from: selectedSquare, to: square, promotion: 'q' });
        if (moved) return;
      }
      const piece = game.get(square);
      if (piece && piece.color === game.turn()) {
        setSelectedSquare(square);
        const moves = game.moves({ square, verbose: true });
        const styles = { [square]: { background: 'rgba(250, 204, 21, 0.35)' } };
        moves.forEach((m) => {
          styles[m.to] = {
            background: m.captured
              ? 'radial-gradient(circle, rgba(239,68,68,.15) 60%, rgba(239,68,68,.85) 68%, transparent 72%)'
              : 'radial-gradient(circle, rgba(245,158,11,.85) 22%, transparent 25%)',
            borderRadius: '50%'
          };
        });
        setOptionSquares(styles);
      } else {
        setSelectedSquare(null);
        setOptionSquares({});
      }
    },
    [selectedSquare, makeMove, game]
  );

  const handleUndo = useCallback(() => {
    if (moveHistory.length === 0) return;
    const newHistory = moveHistory.slice(0, -1);
    const rebuilt = createExploreBaseGame();
    let lastRes = null;
    for (const san of newHistory) {
      lastRes = rebuilt.move(san);
    }
    applyExplorePosition(rebuilt, newHistory, lastRes);
    setMasterMoveNotice(null);
    if (activeMasterGame && masterGameIndex > 0) {
      setMasterGameIndex((idx) => Math.max(0, idx - 1));
    }
  }, [moveHistory, createExploreBaseGame, applyExplorePosition, activeMasterGame, masterGameIndex]);

  const startFreshExplore = useCallback(
    (masterGame = null) => {
      setExploreStartFen(null);
      applyExplorePosition(new Chess(), [], null);
      setActiveMasterGame(masterGame);
      setMasterGameIndex(0);
      setMasterMoveNotice(null);
    },
    [applyExplorePosition]
  );

  const handleReset = useCallback(() => startFreshExplore(null), [startFreshExplore]);

  const handleSelectMasterGame = useCallback((mg) => startFreshExplore(mg), [startFreshExplore]);

  const handleNextMasterMove = useCallback(() => {
    if (!activeMasterGame || masterGameIndex >= activeMasterGame.moves.length) return;
    const san = activeMasterGame.moves[masterGameIndex];
    makeMove(san);
  }, [activeMasterGame, masterGameIndex, makeMove]);

  const handlePrevMasterMove = useCallback(() => {
    if (!activeMasterGame || masterGameIndex <= 0) return;
    handleUndo();
  }, [activeMasterGame, masterGameIndex, handleUndo]);

  const handleStopMasterGame = useCallback(() => {
    setActiveMasterGame(null);
    setMasterGameIndex(0);
    setMasterMoveNotice(null);
  }, []);

  const handleJumpToExplore = useCallback(
    (movesArray, baseFen = null) => {
      const g = createExploreBaseGame(baseFen || null);
      const played = [];
      let lastRes = null;
      for (const san of movesArray) {
        try {
          const res = g.move(san);
          if (res) {
            played.push(res.san);
            lastRes = res;
          } else break;
        } catch {
          break;
        }
      }
      setExploreStartFen(baseFen || null);
      applyExplorePosition(g, played, lastRes);
      setActiveMasterGame(null);
      setMasterGameIndex(0);
      setMasterMoveNotice(null);
      setAppMode('explore');
    },
    [createExploreBaseGame, applyExplorePosition]
  );

  const handleRequestedPackHandled = useCallback(() => {
    setRequestedDrillPackId(null);
  }, []);

  // Reagiert auf Direkt-Sprünge aus Partien, Lehrbuch, Plan-Quiz oder Dashboard
  useEffect(() => {
    if (!launchRequest) return;
    if (launchRequest.type === 'drill') {
      setDrillAnalysisFen(null);
      if (launchRequest.packId) {
        setRequestedDrillPackId(launchRequest.packId);
      }
      setAppMode('drill');
    } else if (launchRequest.type === 'explore') {
      handleJumpToExplore(launchRequest.moves || [], launchRequest.baseFen || null);
    }
    if (onLaunchConsumed) onLaunchConsumed();
  }, [launchRequest, handleJumpToExplore, onLaunchConsumed]);

  const handleLoadAtlasOpening = (opening) => {
    handleJumpToExplore(opening.moves, null);
    setIsAtlasOpen(false);
  };

  const handleStartDrillFromAtlas = (opening) => {
    const matchedPackId = findMatchingDrillPackId(opening);
    setIsAtlasOpen(false);
    setDrillAnalysisFen(null);
    if (matchedPackId) {
      setRequestedDrillPackId(matchedPackId);
    }
    setAppMode('drill');
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isAtlasOpen) {
        setIsAtlasOpen(false);
        return;
      }
      if (appMode !== 'explore' || isAtlasOpen) return;
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowLeft') {
        if (activeMasterGame) handlePrevMasterMove();
        else handleUndo();
      } else if (e.key === 'ArrowRight' && activeMasterGame) {
        handleNextMasterMove();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [appMode, isAtlasOpen, activeMasterGame, handlePrevMasterMove, handleNextMasterMove, handleUndo]);

  // Board Arrows (Master Red / Theory Multi-Color / Engine Cyan)
  // Getrennt berechnet, damit Engine-Tiefenupdates im Buch keine Chessboard-Rerenders auslösen
  const bookOrMasterArrows = useMemo(() => {
    if (!showArrows) return null;

    // 1. Active Master Game -> Red arrow
    if (activeMasterGame && masterGameIndex < activeMasterGame.moves.length) {
      const nextSan = activeMasterGame.moves[masterGameIndex];
      try {
        const helper = new Chess(fen);
        const m = helper.move(nextSan);
        return m ? [{ startSquare: m.from, endSquare: m.to, color: MASTER_GAME_ARROW_COLOR }] : EMPTY_ARROWS;
      } catch {
        return EMPTY_ARROWS;
      }
    }

    // 2. Book theory branches
    const childKeys = Object.keys(currentNode?.children || {});
    if (childKeys.length > 0) {
      const out = [];
      childKeys.slice(0, 6).forEach((san, idx) => {
        try {
          const helper = new Chess(fen);
          const m = helper.move(san);
          if (m) {
            out.push({
              startSquare: m.from,
              endSquare: m.to,
              color: THEORY_ARROW_COLORS[idx % THEORY_ARROW_COLORS.length]
            });
          }
        } catch {
          // ignore
        }
      });
      return out;
    }

    return null;
  }, [showArrows, activeMasterGame, masterGameIndex, currentNode, fen]);

  const needsEngineArrow = showArrows && bookOrMasterArrows === null;
  const engineBestFrom = needsEngineArrow ? engineResult?.bestMove?.from || null : null;
  const engineBestTo = needsEngineArrow ? engineResult?.bestMove?.to || null : null;

  const boardArrows = useMemo(() => {
    if (!showArrows) return EMPTY_ARROWS;
    if (bookOrMasterArrows !== null) return bookOrMasterArrows;
    if (engineBestFrom && engineBestTo) {
      return [{ startSquare: engineBestFrom, endSquare: engineBestTo, color: ENGINE_ARROW_COLOR }];
    }
    return EMPTY_ARROWS;
  }, [showArrows, bookOrMasterArrows, engineBestFrom, engineBestTo]);

  const exploreSquareStyles = useMemo(() => {
    return { ...lastMoveSquares, ...optionSquares };
  }, [lastMoveSquares, optionSquares]);

  const chessboardOptions = useMemo(
    () => ({
      position: fen,
      onPieceDrop: handleDrop,
      onSquareClick: handleSquareClick,
      boardOrientation,
      arrows: boardArrows,
      squareStyles: exploreSquareStyles,
      darkSquareStyle: boardTheme.darkSquareStyle,
      lightSquareStyle: boardTheme.lightSquareStyle,
      animationDurationInMs: 200
    }),
    [fen, handleDrop, handleSquareClick, boardOrientation, boardArrows, exploreSquareStyles, boardTheme]
  );

  const filteredAtlasOpenings = useMemo(() => {
    if (!isAtlasOpen) return [];
    const q = atlasSearch.trim().toLowerCase();
    return OPENING_CATALOG.filter((item) => {
      if (atlasCategory !== 'Alle' && item.category !== atlasCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.eco.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
      );
    });
  }, [isAtlasOpen, atlasCategory, atlasSearch]);

  // White share percentage for evaluation bar (0% - 100%)
  const evalWhitePercent = useMemo(() => getEvalWhitePercent(engineResult), [engineResult]);
  const formattedEvalShort = useMemo(() => formatEngineEval(engineResult, '0.0'), [engineResult]);

  return (
    <div className="flex-1 text-stone-100 flex flex-col">
      {/* Kompakter Unter-Reiter für Eröffnungen (Theorie / Abfrage / Atlas / Ton) */}
      <div className="border-b border-amber-900/20 bg-[#14100d]/85 backdrop-blur-md px-3 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center bg-stone-950/90 border border-amber-900/30 rounded-xl p-1 shadow-inner">
            <button
              onClick={() => setAppMode('explore')}
              className={`salon-btn px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-extrabold flex items-center space-x-1.5 cursor-pointer ${
                appMode === 'explore'
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 shadow-md shadow-amber-500/25'
                  : 'text-stone-400 hover:text-amber-100'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Theorie &amp; Analyse</span>
            </button>
            <button
              onMouseEnter={() => import('./components/OpeningDrillView')}
              onClick={() => setAppMode('drill')}
              className={`salon-btn px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-extrabold flex items-center space-x-1.5 cursor-pointer ${
                appMode === 'drill'
                  ? 'bg-gradient-to-r from-emerald-400 to-emerald-500 text-emerald-950 shadow-md shadow-emerald-500/25'
                  : 'text-stone-400 hover:text-amber-100'
              }`}
            >
              <Target className="w-3.5 h-3.5" />
              <span>Abfrage (32 Repertoires)</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAtlasOpen(true)}
              className="salon-btn px-3 py-1.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-amber-900/35 text-xs font-bold text-amber-300 flex items-center space-x-1.5 cursor-pointer shadow-sm"
            >
              <Compass className="w-4 h-4" />
              <span>Eröffnungs-Atlas ({OPENING_CATALOG.length})</span>
            </button>

            <button
              onClick={() => setMuted((m) => !m)}
              className="salon-btn p-1.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-amber-900/30 text-stone-300 cursor-pointer shadow-sm"
              title={muted ? 'Ton einschalten' : 'Ton ausschalten'}
            >
              {muted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      {appMode === 'drill' ? (
        <Suspense
          fallback={
            <main className="flex-1 flex items-center justify-center p-8 text-stone-400 text-sm font-bold">
              Lade ChessPrep-Abfrage-Modus…
            </main>
          }
        >
          <OpeningDrillView
            muted={muted}
            onJumpToExplore={handleJumpToExplore}
            engineResult={drillAnalysisFen ? engineResult : null}
            stockfishStatus={stockfishStatus}
            isOffline={isOffline}
            onRequestEngineFen={setDrillAnalysisFen}
            requestedPackId={requestedDrillPackId}
            onRequestedPackHandled={handleRequestedPackHandled}
            boardThemeId={boardThemeId}
          />
        </Suspense>
      ) : (
        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6">
          {/* Left Column: Board + Eval Bar + Controls */}
          <div className="w-full max-w-[572px] flex flex-col items-center space-y-3">
            {/* Compact Mobile/Top Status Bar */}
            <div className="w-full flex items-center justify-between salon-card border border-amber-900/25 px-4 py-2.5 rounded-xl text-xs">
              <div className="flex items-center space-x-2.5">
                <span
                  className={`w-3 h-3 rounded-full shadow-sm ${
                    game.turn() === 'w'
                      ? 'bg-[#f5ecd8] ring-2 ring-amber-400/40'
                      : 'bg-stone-700 border border-stone-400'
                  }`}
                ></span>
                <span className="font-bold text-amber-50">
                  {game.isCheckmate()
                    ? `Schachmatt! ${game.turn() === 'w' ? 'Schwarz' : 'Weiß'} gewinnt`
                    : game.isDraw()
                    ? 'Remis'
                    : `${game.turn() === 'w' ? 'Weiß' : 'Schwarz'} am Zug${game.inCheck() ? ' (Schach!)' : ''}`}
                </span>
              </div>
              <span className="font-mono font-bold text-amber-300 bg-stone-950/80 border border-amber-900/30 px-2.5 py-0.5 rounded-lg">
                {engineResult?.engineName || 'Engine'}: {formattedEvalShort}
              </span>
            </div>

            <div className="w-full flex items-stretch gap-2.5">
              {/* Vertical Evaluation Bar */}
              <div
                className="relative w-5 sm:w-6 rounded-xl overflow-hidden bg-stone-950 border border-amber-900/35 shadow-inner flex flex-col justify-end flex-shrink-0"
                title={`Bewertung: ${formattedEvalShort} (Weiß-Sicht)`}
              >
                <div
                  className="w-full bg-[#f3ead8] transition-all duration-300"
                  style={{ height: `${evalWhitePercent}%` }}
                ></div>
                <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-amber-500/55"></div>
              </div>

              {/* Framed Wooden Board Wrapper */}
              <div className="flex-1 min-w-0" ref={boardContainerRef}>
                <div
                  style={{ width: boardWidth, height: boardWidth, ...boardTheme.frameStyle }}
                  className="wood-board-outer rounded-2xl p-2 sm:p-2.5 mx-auto transition-all duration-300"
                >
                  <div className="w-full h-full rounded-lg overflow-hidden shadow-inner ring-1 ring-black/45">
                    <Chessboard options={chessboardOptions} />
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="w-full grid grid-cols-4 gap-2">
              <button
                onClick={handleUndo}
                disabled={moveHistory.length === 0}
                className="salon-btn py-2.5 px-2 rounded-xl salon-card hover:border-amber-500/40 disabled:opacity-40 border border-amber-900/25 text-stone-100 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Undo2 className="w-4 h-4 text-amber-400" />
                <span>Zurück</span>
              </button>
              <button
                onClick={handleReset}
                className="salon-btn py-2.5 px-2 rounded-xl salon-card hover:border-red-500/40 border border-amber-900/25 text-stone-100 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-red-400" />
                <span>Neu</span>
              </button>
              <button
                onClick={() => setBoardOrientation((prev) => (prev === 'white' ? 'black' : 'white'))}
                className="salon-btn py-2.5 px-2 rounded-xl salon-card hover:border-amber-500/40 border border-amber-900/25 text-stone-100 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Repeat className="w-4 h-4 text-amber-300" />
                <span>Drehen</span>
              </button>
              <button
                onClick={() => setShowArrows((prev) => !prev)}
                className={`salon-btn py-2.5 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                  showArrows
                    ? 'bg-emerald-950/65 border-emerald-600/50 text-emerald-300 shadow-sm'
                    : 'salon-card hover:border-stone-600 border-amber-900/25 text-stone-400'
                }`}
              >
                {showArrows ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                <span>Pfeile</span>
              </button>
            </div>

            {onStartSparringFromPosition && (
              <button
                onClick={() =>
                  onStartSparringFromPosition(
                    fen,
                    boardOrientation,
                    currentNode?.encyclopediaData?.name || 'Eröffnungs-Stellung'
                  )
                }
                className="salon-btn w-full py-2.5 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/45 text-emerald-200 text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Swords className="w-4 h-4 text-emerald-400" />
                <span>Ab dieser Stellung gegen Stockfish sparren (mit Blunder-Wächter)</span>
              </button>
            )}

            {/* Move History Strip */}
            <div className="w-full salon-card border border-amber-900/25 rounded-xl px-4 py-2.5 text-xs text-stone-300 flex items-center space-x-2 overflow-x-auto">
              <Layers className="w-4 h-4 text-stone-500 flex-shrink-0" />
              <span className="font-bold text-stone-500 flex-shrink-0">Züge:</span>
              {moveHistory.length === 0 ? (
                <span className="text-stone-500 italic">Ausgangsstellung – ziehe eine Figur oder wähle eine Eröffnung im Atlas.</span>
              ) : (
                <div className="flex items-center space-x-1 font-mono">
                  {moveHistory.map((san, idx) => (
                    <span key={`${san}-${idx}`} className="whitespace-nowrap">
                      {idx % 2 === 0 && <span className="text-stone-500 mr-0.5">{Math.floor(idx / 2) + 1}.</span>}
                      <span className={idx === moveHistory.length - 1 ? 'text-amber-400 font-bold' : 'text-stone-200'}>
                        {san}
                      </span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Smart Info Panel */}
          <div className="w-full lg:w-[480px]">
            <SmartInfoPanel
              currentNode={currentNode}
              moveHistory={moveHistory}
              fen={fen}
              activeMasterGame={activeMasterGame}
              masterGameIndex={masterGameIndex}
              masterMoveNotice={masterMoveNotice}
              onSelectMasterGame={handleSelectMasterGame}
              onNextMasterMove={handleNextMasterMove}
              onPrevMasterMove={handlePrevMasterMove}
              onStopMasterGame={handleStopMasterGame}
              onJumpToMove={makeMove}
              engineResult={engineResult}
              stockfishStatus={stockfishStatus}
              isOffline={isOffline}
              principleAnalysis={principleAnalysis}
            />
          </div>
        </main>
      )}

      {/* Opening Atlas Modal */}
      {isAtlasOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div className="salon-panel border border-amber-900/35 rounded-2xl w-full max-w-5xl max-h-[88vh] flex flex-col overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-amber-900/25 flex items-center justify-between gap-3 bg-gradient-to-br from-stone-900 via-amber-950/25 to-stone-950">
              <div className="flex items-center space-x-2.5">
                <Compass className="w-5 h-5 text-amber-400" />
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white">Eröffnungs-Atlas</h2>
                  <p className="text-[11px] text-stone-400">
                    {OPENING_CATALOG.length} kommentierte Hauptvarianten, Sidelines & unkonventionelle Züge
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAtlasOpen(false)}
                className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 border-b border-stone-800 space-y-3 bg-stone-900/90">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={atlasSearch}
                  onChange={(e) => setAtlasSearch(e.target.value)}
                  placeholder="Suche nach Eröffnung, ECO-Code (z.B. B90) oder Stichwort..."
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ATLAS_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setAtlasCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      atlasCategory === cat
                        ? 'bg-amber-500 text-stone-950'
                        : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 flex-1">
              {filteredAtlasOpenings.map((op) => {
                const matchedPackId = findMatchingDrillPackId(op);
                return (
                  <div
                    key={op.id}
                    className="text-left salon-card border border-stone-800/90 hover:border-amber-500/55 hover:-translate-y-0.5 rounded-xl p-4 flex flex-col justify-between space-y-2.5 transition-all duration-200"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-stone-900 text-amber-400 border border-stone-700">
                          {op.eco}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border truncate max-w-[160px] ${getReputationBadgeStyle(op.reputation)}`}>
                          {op.reputation.split('/')[0].trim()}
                        </span>
                      </div>
                      <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug">{op.name}</h3>
                      <p className="text-[11px] text-amber-300/90 font-medium">{op.badge}</p>
                      <p className="text-[11px] text-stone-400 leading-relaxed">{op.summary}</p>
                    </div>
                    <div className="space-y-2 pt-1.5 border-t border-stone-800/80">
                      <div className="text-[10px] font-mono text-stone-500 truncate">
                        {op.moves.slice(0, 6).join(' ')}…
                      </div>
                      <div className="flex items-center gap-2">
                        {matchedPackId && (
                          <button
                            onClick={() => handleStartDrillFromAtlas(op)}
                            className="flex-1 py-1.5 px-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-[11px] flex items-center justify-center space-x-1 cursor-pointer transition-all"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>Abfrage</span>
                          </button>
                        )}
                        <button
                          onClick={() => handleLoadAtlasOpening(op)}
                          className="flex-1 py-1.5 px-2.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-amber-300 font-bold text-[11px] flex items-center justify-center space-x-1 cursor-pointer transition-all"
                        >
                          <BookOpen className="w-3 h-3" />
                          <span>Theorie</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
              {filteredAtlasOpenings.length === 0 && (
                <div className="col-span-full text-center py-10 text-xs text-stone-400">
                  Keine Eröffnung für diesen Filter gefunden.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
