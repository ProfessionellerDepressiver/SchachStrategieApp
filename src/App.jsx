import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import {
  BookOpen,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  FlipVertical2,
  ShieldAlert,
  Target,
  Trophy,
  Compass,
  Layers,
  CheckCircle2,
  AlertTriangle,
  WifiOff,
  Wifi,
  Play
} from 'lucide-react';
import {
  MIDGAME_CATEGORIES,
  MIDGAME_LESSONS,
  MIDGAME_MASTER_GAMES
} from './data/midgameCurriculum';
import {
  ENDGAME_CATEGORIES,
  ENDGAME_LESSONS,
  ENDGAME_MASTER_GAMES
} from './data/endgameCurriculum';
import {
  StockfishManager,
  analyzePositionPrinciples
} from './engine/offlineEngine';

// Web Audio Soundeffekte (100% Offline)
function playMoveSound(isCapture = false) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = isCapture ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(isCapture ? 220 : 340, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.09);
  } catch (_) {}
}

export default function App() {
  // Service Worker für Offline-Nutzung registrieren
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  // Hauptbereich: 'midgame' oder 'endgame'
  const [activeArea, setActiveArea] = useState('midgame');
  const [activeCategoryId, setActiveCategoryId] = useState('midgame-plan');
  const [activeLessonId, setActiveLessonId] = useState('plan-carlsbad');

  // Brett- und Zug-States
  const [fen, setFen] = useState(MIDGAME_LESSONS[0].fen);
  const [moveHistory, setMoveHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [orientation, setOrientation] = useState('white');
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalTargets, setLegalTargets] = useState([]);
  const [showArrows, setShowArrows] = useState(true);

  // Rechtes Smart Info Panel Tabs
  const [infoTab, setInfoTab] = useState('plan'); // 'plan' | 'traps' | 'games' | 'arrows'
  const [atlasOpen, setAtlasOpen] = useState(false);

  // Meisterpartien Strict Replay State
  const [activeMasterGame, setActiveMasterGame] = useState(null);
  const [masterMoveIndex, setMasterMoveIndex] = useState(0);
  const [masterWarning, setMasterWarning] = useState('');

  // Engine State
  const [engineInfo, setEngineInfo] = useState({
    evalText: '+0.2',
    numericEval: 0.2,
    bestMove: null,
    source: 'Offline-Engine'
  });
  const stockfishRef = useRef(null);

  useEffect(() => {
    const sf = new StockfishManager();
    stockfishRef.current = sf;
    return () => sf.destroy();
  }, []);

  useEffect(() => {
    if (stockfishRef.current) {
      stockfishRef.current.analyze(fen, (info) => {
        setEngineInfo(info);
      });
    }
  }, [fen]);

  // Aktuelle Daten auflösen
  const allCategories = useMemo(
    () => [...MIDGAME_CATEGORIES, ...ENDGAME_CATEGORIES],
    []
  );
  const allLessons = useMemo(
    () => [...MIDGAME_LESSONS, ...ENDGAME_LESSONS],
    []
  );
  const allMasterGames = useMemo(
    () => [...MIDGAME_MASTER_GAMES, ...ENDGAME_MASTER_GAMES],
    []
  );

  const visibleCategories =
    activeArea === 'midgame' ? MIDGAME_CATEGORIES : ENDGAME_CATEGORIES;

  const categoryLessons = useMemo(
    () => allLessons.filter((l) => l.categoryId === activeCategoryId),
    [allLessons, activeCategoryId]
  );

  const currentLesson = useMemo(
    () => allLessons.find((l) => l.id === activeLessonId) || allLessons[0],
    [allLessons, activeLessonId]
  );

  // Lektion laden
  const loadLesson = (lesson) => {
    setActiveMasterGame(null);
    setMasterMoveIndex(0);
    setMasterWarning('');
    setActiveArea(
      MIDGAME_CATEGORIES.some((c) => c.id === lesson.categoryId)
        ? 'midgame'
        : 'endgame'
    );
    setActiveCategoryId(lesson.categoryId);
    setActiveLessonId(lesson.id);
    setFen(lesson.fen);
    setOrientation(lesson.side || 'white');
    setMoveHistory([]);
    setHistoryIndex(-1);
    setSelectedSquare(null);
    setLegalTargets([]);
    setAtlasOpen(false);
  };

  // Bereich wechseln
  const switchArea = (area) => {
    setActiveArea(area);
    const firstCat =
      area === 'midgame' ? MIDGAME_CATEGORIES[0] : ENDGAME_CATEGORIES[0];
    setActiveCategoryId(firstCat.id);
    const firstLesson = allLessons.find((l) => l.categoryId === firstCat.id);
    if (firstLesson) loadLesson(firstLesson);
  };

  // Unterreiter wechseln
  const selectCategory = (catId) => {
    setActiveCategoryId(catId);
    const firstLesson = allLessons.find((l) => l.categoryId === catId);
    if (firstLesson) loadLesson(firstLesson);
  };

  // Meisterpartie starten
  const startMasterGame = (game) => {
    setActiveMasterGame(game);
    setMasterMoveIndex(0);
    setMasterWarning('');
    setFen(game.startFen);
    setOrientation('white');
    setMoveHistory([]);
    setHistoryIndex(-1);
    setSelectedSquare(null);
    setLegalTargets([]);
    setInfoTab('games');
  };

  // Prüfen, ob wir noch in der aktuellen Lektion-Hauptvariante sind
  const lessonProgress = useMemo(() => {
    if (activeMasterGame) return { inLine: false, step: 0, offLine: false };
    const line = currentLesson.mainLine || [];
    if (moveHistory.length === 0) {
      return { inLine: true, step: 0, offLine: false };
    }
    const matches = moveHistory.every((m, idx) => line[idx] === m);
    if (matches && moveHistory.length <= line.length) {
      return { inLine: true, step: moveHistory.length, offLine: false };
    }
    return { inLine: false, step: moveHistory.length, offLine: true };
  }, [activeMasterGame, currentLesson, moveHistory]);

  // Zug ausführen
  const executeMove = (moveInput) => {
    const chess = new Chess(fen);

    // Strict Master Game Mode
    if (activeMasterGame) {
      const expectedSan = activeMasterGame.moves[masterMoveIndex];
      if (!expectedSan) return false;
      let attempted = null;
      try {
        attempted = chess.move(moveInput);
      } catch (_) {
        return false;
      }
      if (!attempted) return false;

      if (attempted.san !== expectedSan) {
        setMasterWarning(
          `Im Meisterpartien-Modus ist nur der Originalzug ${expectedSan} erlaubt.`
        );
        return false;
      }

      setMasterWarning('');
      setFen(chess.fen());
      setMoveHistory((prev) => [...prev, attempted.san]);
      setHistoryIndex((prev) => prev + 1);
      setMasterMoveIndex((prev) => prev + 1);
      setSelectedSquare(null);
      setLegalTargets([]);
      playMoveSound(Boolean(attempted.captured));
      return true;
    }

    // Normaler Strategie- & Analyse-Modus
    let moveResult = null;
    try {
      moveResult = chess.move(moveInput);
    } catch (_) {
      return false;
    }
    if (!moveResult) return false;

    const slicedHistory = moveHistory.slice(0, historyIndex + 1);
    const nextHistory = [...slicedHistory, moveResult.san];
    setFen(chess.fen());
    setMoveHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
    setSelectedSquare(null);
    setLegalTargets([]);
    playMoveSound(Boolean(moveResult.captured));
    return true;
  };

  // Klick-zu-Klick Steuerung
  const handleSquareClick = (square) => {
    const chess = new Chess(fen);

    if (selectedSquare) {
      if (selectedSquare === square) {
        setSelectedSquare(null);
        setLegalTargets([]);
        return;
      }
      const moved = executeMove({
        from: selectedSquare,
        to: square,
        promotion: 'q'
      });
      if (moved) return;
    }

    const piece = chess.get(square);
    if (piece && piece.color === chess.turn()) {
      const moves = chess.moves({ square, verbose: true });
      setSelectedSquare(square);
      setLegalTargets(moves.map((m) => ({ to: m.to, captured: Boolean(m.captured) })));
    } else {
      setSelectedSquare(null);
      setLegalTargets([]);
    }
  };

  // Vor- und Zurückspringen
  const stepBack = () => {
    if (activeMasterGame) {
      if (masterMoveIndex <= 0) return;
      const targetIdx = masterMoveIndex - 1;
      const c = new Chess(activeMasterGame.startFen);
      const hist = [];
      for (let i = 0; i < targetIdx; i++) {
        const m = c.move(activeMasterGame.moves[i]);
        if (m) hist.push(m.san);
      }
      setFen(c.fen());
      setMoveHistory(hist);
      setHistoryIndex(hist.length - 1);
      setMasterMoveIndex(targetIdx);
      setMasterWarning('');
      setSelectedSquare(null);
      setLegalTargets([]);
      return;
    }

    if (historyIndex < 0) return;
    const targetIdx = historyIndex - 1;
    const c = new Chess(currentLesson.fen);
    for (let i = 0; i <= targetIdx; i++) {
      c.move(moveHistory[i]);
    }
    setFen(c.fen());
    setHistoryIndex(targetIdx);
    setSelectedSquare(null);
    setLegalTargets([]);
  };

  const stepForward = () => {
    if (activeMasterGame) {
      const nextSan = activeMasterGame.moves[masterMoveIndex];
      if (nextSan) executeMove(nextSan);
      return;
    }

    if (historyIndex + 1 < moveHistory.length) {
      const targetIdx = historyIndex + 1;
      const c = new Chess(currentLesson.fen);
      for (let i = 0; i <= targetIdx; i++) {
        c.move(moveHistory[i]);
      }
      setFen(c.fen());
      setHistoryIndex(targetIdx);
      setSelectedSquare(null);
      setLegalTargets([]);
      return;
    }

    if (lessonProgress.inLine && lessonProgress.step < currentLesson.mainLine.length) {
      executeMove(currentLesson.mainLine[lessonProgress.step]);
    }
  };

  const resetPosition = () => {
    if (activeMasterGame) {
      startMasterGame(activeMasterGame);
      return;
    }
    setFen(currentLesson.fen);
    setMoveHistory([]);
    setHistoryIndex(-1);
    setSelectedSquare(null);
    setLegalTargets([]);
  };

  // Pfeile berechnen
  const boardArrows = useMemo(() => {
    if (!showArrows) return [];
    const arrows = [];
    const chess = new Chess(fen);

    const sanToArrow = (san, color) => {
      try {
        const temp = new Chess(fen);
        const mv = temp.move(san);
        if (mv) return { startSquare: mv.from, endSquare: mv.to, color };
      } catch (_) {}
      return null;
    };

    // 1. Im Meisterpartien-Modus: Ausschließlich rote Pfeile!
    if (activeMasterGame) {
      const nextSan = activeMasterGame.moves[masterMoveIndex];
      if (nextSan) {
        const red = sanToArrow(nextSan, '#ef4444');
        if (red) arrows.push(red);
      }
      return arrows;
    }

    // 2. In der Lektion-Hauptvariante: Grün = Hauptplan, Blau/Orange = Alternativen, Rot = Falle (im Fallen-Tab)
    if (lessonProgress.inLine) {
      const nextMainSan = currentLesson.mainLine[lessonProgress.step];
      if (nextMainSan) {
        const green = sanToArrow(nextMainSan, '#22c55e');
        if (green) arrows.push(green);
      }

      if (lessonProgress.step === 0) {
        const altColors = ['#3b82f6', '#f97316'];
        (currentLesson.alternatives || []).forEach((alt, idx) => {
          const arr = sanToArrow(alt.move, altColors[idx % altColors.length]);
          if (arr) arrows.push(arr);
        });

        if (infoTab === 'traps' && currentLesson.trap?.move) {
          const trapArr = sanToArrow(currentLesson.trap.move, '#ef4444');
          if (trapArr) arrows.push(trapArr);
        }
      }
      return arrows;
    }

    // 3. Außerhalb der Hauptlinie: Türkiser Offline-Stockfish-Pfeil
    if (engineInfo.bestMove && !chess.isGameOver()) {
      arrows.push({
        startSquare: engineInfo.bestMove.from,
        endSquare: engineInfo.bestMove.to,
        color: '#06b6d4'
      });
    }

    return arrows;
  }, [
    showArrows,
    fen,
    activeMasterGame,
    masterMoveIndex,
    lessonProgress,
    currentLesson,
    infoTab,
    engineInfo
  ]);

  // Felder-Highlights für Klick-zu-Klick
  const squareStyles = useMemo(() => {
    const styles = {};
    if (selectedSquare) {
      styles[selectedSquare] = { backgroundColor: 'rgba(250, 204, 21, 0.45)' };
    }
    legalTargets.forEach((t) => {
      styles[t.to] = t.captured
        ? {
            background:
              'radial-gradient(circle, transparent 58%, rgba(239, 68, 68, 0.75) 62%)'
          }
        : {
            background:
              'radial-gradient(circle, rgba(34, 197, 94, 0.75) 22%, transparent 25%)'
          };
    });
    return styles;
  }, [selectedSquare, legalTargets]);

  const livePrincipleReport = useMemo(
    () => analyzePositionPrinciples(fen),
    [fen]
  );

  // Bewertungsbalken Prozentwert (Weiß unten/links)
  const evalPercent = useMemo(() => {
    const clamped = Math.max(-8, Math.min(8, engineInfo.numericEval));
    return Math.round(((clamped + 8) / 16) * 100);
  }, [engineInfo.numericEval]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Header */}
      <header className="bg-slate-900/95 border-b border-slate-800 px-3 py-2.5 sticky top-0 z-30 backdrop-blur">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="bg-amber-500/15 border border-amber-400/30 p-2 rounded-xl text-amber-400">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white leading-tight">
                Strategie & Endspiel Masterclass
              </h1>
              <p className="text-[11px] text-slate-400">
                1500 → 2000+ Elo • 12 Spezial-Module
              </p>
            </div>
          </div>

          {/* Bereichs-Umschalter: Mittelspiel vs. Endspiel + Atlas */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => switchArea('midgame')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeArea === 'midgame'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Mittelspiel (6)
            </button>
            <button
              onClick={() => switchArea('endgame')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeArea === 'endgame'
                  ? 'bg-emerald-500 text-slate-950 shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Endspiel (6)
            </button>
            <button
              onClick={() => setAtlasOpen(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5 shadow"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Alle 12 Reiter</span>
            </button>
            <span
              title={isOnline ? 'Online' : 'Offline-Modus aktiv'}
              className={`p-1.5 rounded-lg border ${
                isOnline
                  ? 'bg-emerald-950/50 border-emerald-700/50 text-emerald-400'
                  : 'bg-amber-950/50 border-amber-700/50 text-amber-400'
              }`}
            >
              {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            </span>
          </div>
        </div>

        {/* Horizontal scrollbare Unterreiter-Leiste für schnellen Wechsel am Handy */}
        <div className="max-w-7xl mx-auto mt-2.5 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {visibleCategories.map((cat) => {
            const active = cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                onClick={() => selectCategory(cat.id)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-semibold border transition shrink-0 ${
                  active
                    ? activeArea === 'midgame'
                      ? 'bg-amber-400/15 border-amber-400 text-amber-300'
                      : 'bg-emerald-400/15 border-emerald-400 text-emerald-300'
                    : 'bg-slate-800/70 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      </header>

      {/* Hauptbereich: Brett links + Smart Info Panel rechts */}
      <main className="max-w-7xl w-full mx-auto flex-1 p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Linke Spalte: Lektions-Auswahl, Eval-Bar, Schachbrett & Steuerung */}
        <div className="lg:col-span-6 flex flex-col items-center w-full">
          {/* Lektions-Umschalter innerhalb des gewählten Reiters */}
          <div className="w-full max-w-[540px] mb-2.5 flex flex-wrap gap-1.5">
            {categoryLessons.map((les) => (
              <button
                key={les.id}
                onClick={() => loadLesson(les)}
                className={`flex-1 min-w-[140px] text-left px-3 py-2 rounded-xl border text-xs transition ${
                  les.id === currentLesson.id && !activeMasterGame
                    ? 'bg-slate-800 border-amber-400/70 text-white shadow'
                    : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="font-bold truncate">{les.title}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{les.rating}</div>
              </button>
            ))}
          </div>

          {/* Live-Bewertungsbalken */}
          <div className="w-full max-w-[540px] mb-2 bg-slate-900 border border-slate-800 rounded-xl p-2">
            <div className="flex justify-between items-center text-[11px] mb-1 px-1">
              <span className="font-mono font-bold text-slate-200">
                Eval: {engineInfo.evalText}
              </span>
              <span className="text-slate-400">
                {engineInfo.source}
                {engineInfo.bestMove ? ` • Vorschlag: ${engineInfo.bestMove.san}` : ''}
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden flex border border-slate-700">
              <div
                className="bg-slate-100 transition-all duration-300"
                style={{ width: `${evalPercent}%` }}
              />
              <div
                className="bg-slate-950 transition-all duration-300"
                style={{ width: `${100 - evalPercent}%` }}
              />
            </div>
          </div>

          {/* Schachbrett (react-chessboard v5 options API) */}
          <div className="w-full max-w-[540px] aspect-square rounded-xl overflow-hidden shadow-2xl border-2 border-slate-800">
            <Chessboard
              options={{
                id: 'strategy-endgame-board',
                position: fen,
                boardOrientation: orientation,
                arrows: boardArrows,
                squareStyles,
                darkSquareStyle: { backgroundColor: '#3b4d6b' },
                lightSquareStyle: { backgroundColor: '#cbd5e1' },
                onPieceDrop: ({ sourceSquare, targetSquare }) => {
                  if (!targetSquare) return false;
                  return executeMove({
                    from: sourceSquare,
                    to: targetSquare,
                    promotion: 'q'
                  });
                },
                onSquareClick: ({ square }) => handleSquareClick(square),
                allowDrawingArrows: true,
                clearArrowsOnClick: false,
                clearArrowsOnPositionChange: false,
                animationDurationInMs: 180
              }}
            />
          </div>

          {/* Steuerungsleiste unter dem Brett */}
          <div className="w-full max-w-[540px] mt-3 grid grid-cols-5 gap-1.5">
            <button
              onClick={stepBack}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 rounded-xl flex items-center justify-center gap-1 text-xs font-semibold border border-slate-700"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Zurück</span>
            </button>
            <button
              onClick={stepForward}
              className="bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded-xl flex items-center justify-center gap-1 text-xs font-bold shadow"
            >
              <span>Nächster</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                setOrientation((o) => (o === 'white' ? 'black' : 'white'))
              }
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 rounded-xl flex items-center justify-center gap-1 text-xs font-semibold border border-slate-700"
            >
              <FlipVertical2 className="w-4 h-4" />
              <span>Drehen</span>
            </button>
            <button
              onClick={() => setShowArrows((s) => !s)}
              className={`py-2.5 rounded-xl flex items-center justify-center text-xs font-semibold border ${
                showArrows
                  ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              {showArrows ? 'Pfeile: An' : 'Pfeile: Aus'}
            </button>
            <button
              onClick={resetPosition}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 rounded-xl flex items-center justify-center gap-1 text-xs font-semibold border border-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Rechte Spalte: 4-Tab Smart Info Panel */}
        <div className="lg:col-span-6 w-full bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          {/* Panel Header */}
          <div className="p-4 bg-slate-800/80 border-b border-slate-700/80">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
                {allCategories.find((c) => c.id === activeCategoryId)?.title}
              </span>
              <span className="text-xs font-mono text-slate-400">
                {activeMasterGame
                  ? `Meisterpartie • Zug ${masterMoveIndex}/${activeMasterGame.moves.length}`
                  : `Zug-Fortschritt: ${lessonProgress.step}/${currentLesson.mainLine.length}`}
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-white mt-1.5">
              {activeMasterGame ? activeMasterGame.title : currentLesson.title}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {activeMasterGame
                ? activeMasterGame.subtitle
                : currentLesson.pawnStructure}
            </p>
          </div>

          {/* 4 Tabs */}
          <div className="grid grid-cols-4 border-b border-slate-800 bg-slate-950/60 text-xs font-bold">
            <button
              onClick={() => setInfoTab('plan')}
              className={`py-3 border-b-2 transition ${
                infoTab === 'plan'
                  ? 'border-amber-400 text-amber-300 bg-slate-800/40'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Plan & Diagnose
            </button>
            <button
              onClick={() => setInfoTab('traps')}
              className={`py-3 border-b-2 transition ${
                infoTab === 'traps'
                  ? 'border-rose-400 text-rose-300 bg-slate-800/40'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Fallen & Abtausch
            </button>
            <button
              onClick={() => setInfoTab('games')}
              className={`py-3 border-b-2 transition ${
                infoTab === 'games'
                  ? 'border-red-400 text-red-300 bg-slate-800/40'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Meisterpartien
            </button>
            <button
              onClick={() => setInfoTab('arrows')}
              className={`py-3 border-b-2 transition ${
                infoTab === 'arrows'
                  ? 'border-cyan-400 text-cyan-300 bg-slate-800/40'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Pfeilfarben
            </button>
          </div>

          {/* Tab Inhalte */}
          <div className="p-4 sm:p-5 space-y-4 text-sm leading-relaxed max-h-[600px] overflow-y-auto">
            {/* TAB 1: PLAN & DIAGNOSE */}
            {infoTab === 'plan' && (
              <>
                {lessonProgress.offLine && !activeMasterGame && (
                  <div className="bg-cyan-950/40 border border-cyan-500/40 rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                        {livePrincipleReport.phase}
                      </span>
                      <button
                        onClick={resetPosition}
                        className="text-xs bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 px-2.5 py-1 rounded-lg font-semibold"
                      >
                        Zurück zum Plan
                      </button>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-200">
                      {livePrincipleReport.insights.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-cyan-400 font-bold">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h3 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-1.5 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-amber-400" />
                    <span>Stellungs-Diagnose & Ungleichgewichte</span>
                  </h3>
                  <p className="bg-slate-800/50 border border-slate-700/60 p-3.5 rounded-xl text-slate-200 text-xs sm:text-sm">
                    {currentLesson.diagnosis}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Konkreter Schritt-für-Schritt-Plan</span>
                  </h3>
                  <ul className="space-y-2">
                    {currentLesson.planSteps.map((step, idx) => (
                      <li
                        key={idx}
                        className="bg-slate-800/40 border border-slate-800 p-3 rounded-xl text-xs sm:text-sm text-slate-200"
                      >
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hauptvariante Züge zum Anklicken */}
                <div className="bg-emerald-950/30 border border-emerald-700/40 p-3.5 rounded-xl">
                  <div className="text-xs font-bold text-emerald-300 mb-1.5">
                    Muster-Ausführung (Grüner Pfeil):
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {currentLesson.mainLine.map((mv, idx) => (
                      <span
                        key={idx}
                        className={`px-2 py-0.5 rounded font-mono text-xs ${
                          idx < lessonProgress.step
                            ? 'bg-emerald-500 text-slate-950 font-bold'
                            : idx === lessonProgress.step
                            ? 'bg-emerald-500/25 border border-emerald-400 text-emerald-200 font-bold'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {mv}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-300">
                    {currentLesson.mainLineComment}
                  </p>
                </div>

                {/* Spielbare Alternativen (Blau / Orange) */}
                {currentLesson.alternatives?.length > 0 && (
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-1.5">
                      Gute Alternativpläne (Blauer / Orangener Pfeil)
                    </h3>
                    <div className="space-y-2">
                      {currentLesson.alternatives.map((alt, idx) => (
                        <div
                          key={idx}
                          className="bg-blue-950/25 border border-blue-700/40 p-3 rounded-xl text-xs"
                        >
                          <div className="font-bold text-blue-300 mb-1">
                            Zug {alt.move} — {alt.label}
                          </div>
                          <p className="text-slate-300">{alt.explanation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* TAB 2: FALLEN & ABTAUSCH-CHECK */}
            {infoTab === 'traps' && (
              <div className="space-y-4">
                {currentLesson.trap ? (
                  <div className="bg-rose-950/35 border border-rose-500/50 p-4 rounded-xl space-y-2.5">
                    <div className="flex items-center gap-2 text-rose-300 font-extrabold text-sm">
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{currentLesson.trap.title}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200">
                      {currentLesson.trap.explanation}
                    </p>
                    <div className="pt-1">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-rose-300 block mb-1">
                        Widerlegung auf dem Brett (Roter Pfeil):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {currentLesson.trap.refutationLine.map((m, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-200 font-mono text-xs"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">
                    Für diese Stellung ist kein separater Fehlerzug hinterlegt.
                  </p>
                )}

                <div className="bg-slate-800/50 border border-slate-700/60 p-3.5 rounded-xl text-xs space-y-1.5">
                  <div className="font-bold text-amber-300">
                    Checkliste vor jedem Abtausch & Bauernvorstoß:
                  </div>
                  <p className="text-slate-300">
                    1. Verbessert der Abtausch die gegnerische Bauernstruktur oder aktiviert er seinen schlechten Läufer?
                  </p>
                  <p className="text-slate-300">
                    2. Entsteht durch den Abtausch ein theoretisches Remis-Endspiel (ungleichfarbige Läufer, Patt-Festung, Philidor)?
                  </p>
                  <p className="text-slate-300">
                    3. Habe ich zuerst alle meine Figuren verbessert („Nicht eilen“), bevor ich die Spannung auflöse?
                  </p>
                </div>
              </div>
            )}

            {/* TAB 3: MEISTERPARTIEN (STRICT REPLAY MIT ROTEN PFEILEN) */}
            {infoTab === 'games' && (
              <div className="space-y-4">
                {activeMasterGame && (
                  <div className="bg-red-950/35 border border-red-500/50 p-3.5 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-red-300 uppercase tracking-wider">
                        Strict Replay aktiv (Nur rote Pfeile)
                      </span>
                      <button
                        onClick={resetPosition}
                        className="text-xs bg-red-500/20 hover:bg-red-500/30 text-red-200 px-2.5 py-1 rounded-lg font-semibold"
                      >
                        Partie neu starten
                      </button>
                    </div>
                    <p className="text-xs text-slate-200">
                      Spiele den roten Pfeil auf dem Brett nach oder klicke unten auf{' '}
                      <strong>Nächster</strong>.
                    </p>
                    {masterWarning && (
                      <div className="text-xs font-semibold text-amber-300 bg-amber-950/60 border border-amber-500/40 p-2 rounded-lg">
                        {masterWarning}
                      </div>
                    )}
                    {activeMasterGame.comments[masterMoveIndex] && (
                      <div className="text-xs text-emerald-200 bg-emerald-950/50 border border-emerald-500/40 p-2.5 rounded-lg">
                        <strong>Großmeister-Notiz:</strong>{' '}
                        {activeMasterGame.comments[masterMoveIndex]}
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-2">
                  <h3 className="text-xs uppercase tracking-wider font-bold text-slate-400 flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    <span>Klassische Strategie- & Endspiel-Meisterpartien</span>
                  </h3>
                  {allMasterGames.map((game) => {
                    const isCurrent = activeMasterGame?.id === game.id;
                    return (
                      <button
                        key={game.id}
                        onClick={() => startMasterGame(game)}
                        className={`w-full text-left p-3.5 rounded-xl border transition flex items-center justify-between gap-3 ${
                          isCurrent
                            ? 'bg-red-950/30 border-red-500 text-white'
                            : 'bg-slate-800/50 border-slate-700/70 hover:bg-slate-800 text-slate-200'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-xs sm:text-sm">
                            {game.title}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {game.subtitle} • {game.categoryLabel}
                          </div>
                        </div>
                        <span className="shrink-0 bg-red-500/20 text-red-300 border border-red-500/40 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                          <Play className="w-3 h-3" />
                          <span>Nachspielen</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 4: PFEILFARBEN */}
            {infoTab === 'arrows' && (
              <div className="space-y-2.5 text-xs">
                <div className="bg-slate-800/50 border border-slate-700/70 p-3 rounded-xl flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full bg-emerald-500 shrink-0" />
                  <div>
                    <div className="font-bold text-emerald-300">Grüner Pfeil — Hauptplan / Technikzug</div>
                    <p className="text-slate-300">
                      Der objektiv stärkste strategische oder technische Zug der Lektion.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-800/50 border border-slate-700/70 p-3 rounded-xl flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full bg-blue-500 shrink-0" />
                  <div>
                    <div className="font-bold text-blue-300">Blauer Pfeil — 1. Strategische Alternative</div>
                    <p className="text-slate-300">
                      Ein vollwertiger Alternativplan (z. B. langsamerer Aufbau statt direktem Vorstoß).
                    </p>
                  </div>
                </div>

                <div className="bg-slate-800/50 border border-slate-700/70 p-3 rounded-xl flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full bg-orange-500 shrink-0" />
                  <div>
                    <div className="font-bold text-orange-300">Orangener Pfeil — 2. Strategische Alternative</div>
                    <p className="text-slate-300">
                      Weitere spielbare Fortsetzung mit anderem Schwerpunkt.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-800/50 border border-slate-700/70 p-3 rounded-xl flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full bg-red-500 shrink-0" />
                  <div>
                    <div className="font-bold text-red-300">Roter Pfeil — Meisterzug / Typischer 1500-Elo-Fehler</div>
                    <p className="text-slate-300">
                      Im Reiter <strong>Meisterpartien</strong> der nächste Zug des Großmeisters; im Reiter <strong>Fallen & Abtausch</strong> der verlockende Fehlerzug.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-800/50 border border-slate-700/70 p-3 rounded-xl flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full bg-cyan-500 shrink-0" />
                  <div>
                    <div className="font-bold text-cyan-300">Türkiser Pfeil — Offline-Stockfish Empfehlung</div>
                    <p className="text-slate-300">
                      Erscheint automatisch, sobald du freie Varianten abseits der Musterlösung ausprobierst.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modal: Alle 12 Reiter im Überblick (Strategie- & Endspiel-Atlas) */}
      {atlasOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-3">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full max-h-[88vh] overflow-y-auto p-5 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg font-extrabold text-white">
                  Strategie- & Endspiel-Atlas (Alle 12 Spezial-Reiter)
                </h2>
              </div>
              <button
                onClick={() => setAtlasOpen(false)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
              >
                Schließen
              </button>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-400 mb-2.5">
                Bereich A: Mittelspiel-Masterclass (6 Reiter)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {MIDGAME_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      selectCategory(cat.id);
                      setAtlasOpen(false);
                    }}
                    className="text-left bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 p-3.5 rounded-xl transition"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white">{cat.title}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 font-semibold">
                        {cat.badge}
                      </span>
                    </div>
                    <div className="text-xs text-amber-200/80 mt-0.5">{cat.subtitle}</div>
                    <p className="text-xs text-slate-400 mt-1.5">{cat.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-2.5">
                Bereich B: Endspiel-Masterclass (6 Reiter)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ENDGAME_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      selectCategory(cat.id);
                      setAtlasOpen(false);
                    }}
                    className="text-left bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 p-3.5 rounded-xl transition"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white">{cat.title}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-400/15 text-emerald-300 font-semibold">
                        {cat.badge}
                      </span>
                    </div>
                    <div className="text-xs text-emerald-200/80 mt-0.5">{cat.subtitle}</div>
                    <p className="text-xs text-slate-400 mt-1.5">{cat.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}