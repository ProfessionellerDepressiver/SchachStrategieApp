import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import {
  BookOpen,
  Compass,
  Crown,
  RotateCcw,
  FlipVertical,
  ChevronRight,
  ChevronLeft,
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  Swords,
  ShieldAlert,
  Sparkles,
  Upload,
  Trash2,
  Play,
  X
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
import { evaluatePositionAsync } from './engine/offlineEngine';
import { parsePgnStudyToLessons } from './utils/pgnImporter';

const STORAGE_KEY_CUSTOM_LESSONS = 'schach_strategie_custom_lessons_v1';

export default function App() {
  // Hauptbereich: 'midgame' | 'endgame' | 'masters'
  const [activeArea, setActiveArea] = useState('endgame');
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    'endgame-transformation'
  );
  const [selectedLessonId, setSelectedLessonId] = useState('trans-queen-trade');
  const [activeTab, setActiveTab] = useState('plan'); // 'plan' | 'traps' | 'arrows'

  // Eigene importierte PGN-Lektionen
  const [customLessons, setCustomLessons] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CUSTOM_LESSONS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // PGN-Import Modal State
  const [showImportModal, setShowImportModal] = useState(false);
  const [importCategory, setImportCategory] = useState('endgame-transformation');
  const [importPgnText, setImportPgnText] = useState('');
  const [importError, setImportError] = useState('');

  // Schachbrett & Spielzustand
  const [game, setGame] = useState(() => new Chess());
  const [fen, setFen] = useState(game.fen());
  const [boardOrientation, setBoardOrientation] = useState('white');
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalTargets, setLegalTargets] = useState([]);
  const [showArrows, setShowArrows] = useState(true);

  // Lektions-Fortschritt & Fallen-Simulation
  const [lessonStep, setLessonStep] = useState(0);
  const [feedbackMsg, setFeedbackMsg] = useState(null);
  const [trapDemoActive, setTrapDemoActive] = useState(false);
  const [trapDemoStep, setTrapDemoStep] = useState(0);

  // Meisterpartien-Modus
  const [selectedMasterGameId, setSelectedMasterGameId] = useState(
    'gm-capablanca-tartakower'
  );
  const [masterMoveIndex, setMasterMoveIndex] = useState(0);

  // Engine-Bewertung
  const [engineEval, setEngineEval] = useState({
    scoreText: '0.0',
    bestMove: null,
    source: 'Offline'
  });

  const audioCtxRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY_CUSTOM_LESSONS,
        JSON.stringify(customLessons)
      );
    } catch {
      // Ignorieren falls Storage voll
    }
  }, [customLessons]);

  const allCategories = useMemo(
    () => [...MIDGAME_CATEGORIES, ...ENDGAME_CATEGORIES],
    []
  );

  const areaCategories = useMemo(() => {
    if (activeArea === 'midgame') return MIDGAME_CATEGORIES;
    if (activeArea === 'endgame') return ENDGAME_CATEGORIES;
    return [];
  }, [activeArea]);

  const allLessons = useMemo(
    () => [...MIDGAME_LESSONS, ...ENDGAME_LESSONS, ...customLessons],
    [customLessons]
  );

  const categoryLessons = useMemo(
    () => allLessons.filter((l) => l.categoryId === selectedCategoryId),
    [allLessons, selectedCategoryId]
  );

  const currentLesson = useMemo(
    () =>
      categoryLessons.find((l) => l.id === selectedLessonId) ||
      categoryLessons[0] ||
      allLessons[0],
    [categoryLessons, selectedLessonId, allLessons]
  );

  const allMasterGames = useMemo(
    () => [...ENDGAME_MASTER_GAMES, ...MIDGAME_MASTER_GAMES],
    []
  );

  const currentMasterGame = useMemo(
    () =>
      allMasterGames.find((g) => g.id === selectedMasterGameId) ||
      allMasterGames[0],
    [allMasterGames, selectedMasterGameId]
  );

  // Klick-Sound ohne Verzögerung
  const playMoveSound = (isCapture = false) => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(
        isCapture ? 220 : 340,
        ctx.currentTime
      );
      osc.frequency.exponentialRampToValueAtTime(
        isCapture ? 95 : 140,
        ctx.currentTime + 0.06
      );
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.065);
    } catch {
      // Audio optional
    }
  };

  // Lektion laden
  useEffect(() => {
    if (activeArea === 'masters') return;
    if (!currentLesson) return;

    const newGame = new Chess();
    try {
      newGame.load(currentLesson.fen);
    } catch {
      newGame.reset();
    }
    setGame(newGame);
    setFen(newGame.fen());
    setBoardOrientation(currentLesson.side || 'white');
    setLessonStep(0);
    setTrapDemoActive(false);
    setTrapDemoStep(0);
    setSelectedSquare(null);
    setLegalTargets([]);
    setFeedbackMsg(null);
  }, [currentLesson, activeArea]);

  // Meisterpartie laden
  useEffect(() => {
    if (activeArea !== 'masters' || !currentMasterGame) return;
    const newGame = new Chess();
    try {
      newGame.load(currentMasterGame.startFen);
    } catch {
      newGame.reset();
    }
    setGame(newGame);
    setFen(newGame.fen());
    setBoardOrientation('white');
    setMasterMoveIndex(0);
    setSelectedSquare(null);
    setLegalTargets([]);
    setFeedbackMsg(null);
  }, [currentMasterGame, activeArea]);

  // Asynchrone Engine-Bewertung im Hintergrund
  useEffect(() => {
    let cancelled = false;
    evaluatePositionAsync(fen, (res) => {
      if (!cancelled && res) {
        setEngineEval(res);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [fen]);

  // Bereich wechseln
  const handleAreaChange = (area) => {
    setActiveArea(area);
    if (area === 'midgame') {
      const firstCat = MIDGAME_CATEGORIES[0].id;
      setSelectedCategoryId(firstCat);
      const firstLesson = allLessons.find((l) => l.categoryId === firstCat);
      if (firstLesson) setSelectedLessonId(firstLesson.id);
    } else if (area === 'endgame') {
      const firstCat = ENDGAME_CATEGORIES[0].id;
      setSelectedCategoryId(firstCat);
      const firstLesson = allLessons.find((l) => l.categoryId === firstCat);
      if (firstLesson) setSelectedLessonId(firstLesson.id);
    }
  };

  // Kategorie wechseln
  const handleCategoryChange = (catId) => {
    setSelectedCategoryId(catId);
    const firstLesson = allLessons.find((l) => l.categoryId === catId);
    if (firstLesson) setSelectedLessonId(firstLesson.id);
  };

  // Zug ausführen (Lektion, Fallen-Demo oder Meisterpartie)
  const attemptMove = (from, to) => {
    const tempGame = new Chess(game.fen());
    const moveObj = tempGame.move({ from, to, promotion: 'q' });
    if (!moveObj) return false;

    // 1. MEISTERPARTIEN-MODUS (Strict Replay mit roten Pfeilen)
    if (activeArea === 'masters') {
      const expectedSan = currentMasterGame.moves[masterMoveIndex];
      if (!expectedSan) return false;

      if (moveObj.san === expectedSan) {
        setGame(tempGame);
        setFen(tempGame.fen());
        setMasterMoveIndex((prev) => prev + 1);
        setSelectedSquare(null);
        setLegalTargets([]);
        playMoveSound(Boolean(moveObj.captured));
        setFeedbackMsg({
          type: 'success',
          text: `Meisterzug ${moveObj.san} gespielt!`
        });
        return true;
      } else {
        setFeedbackMsg({
          type: 'warning',
          text: `Im Meisterpartien-Modus erwartet die Partie ${expectedSan} (roter Pfeil).`
        });
        return false;
      }
    }

    // 2. FALLEN-SIMULATION AKTIV
    if (trapDemoActive && currentLesson?.trap?.refutationLine) {
      const expectedTrapMove =
        currentLesson.trap.refutationLine[trapDemoStep];
      if (expectedTrapMove && moveObj.san === expectedTrapMove) {
        setGame(tempGame);
        setFen(tempGame.fen());
        setTrapDemoStep((prev) => prev + 1);
        setSelectedSquare(null);
        setLegalTargets([]);
        playMoveSound(Boolean(moveObj.captured));
        return true;
      }
    }

    // 3. REGULÄRE LEKTION (mit flexibler Akzeptanz guter Alternativen!)
    if (!currentLesson) return false;
    const expectedMove = currentLesson.mainLine[lessonStep];

    // Prüfen, ob im 1. Zug eine gute Alternative gespielt wurde
    if (lessonStep === 0 && moveObj.san !== expectedMove) {
      const acceptedList = currentLesson.acceptedFirstMoves || [];
      const matchingAlt = (currentLesson.alternatives || []).find(
        (alt) => alt.move === moveObj.san
      );

      if (acceptedList.includes(moveObj.san) || matchingAlt) {
        setGame(tempGame);
        setFen(tempGame.fen());
        setSelectedSquare(null);
        setLegalTargets([]);
        playMoveSound(Boolean(moveObj.captured));
        setFeedbackMsg({
          type: 'info',
          text: matchingAlt
            ? `Gute Alternative (${moveObj.san}): ${matchingAlt.explanation}`
            : `Guter Planzug (${moveObj.san})! Auch ${expectedMove} gehört zum gleichen strategischen Plan.`
        });
        return true;
      }

      // Prüfen, ob der typische 1500-Elo-Fehler gespielt wurde
      if (currentLesson.trap && moveObj.san === currentLesson.trap.move) {
        setGame(tempGame);
        setFen(tempGame.fen());
        setSelectedSquare(null);
        setLegalTargets([]);
        playMoveSound(Boolean(moveObj.captured));
        setFeedbackMsg({
          type: 'error',
          text: `${currentLesson.trap.title}: ${currentLesson.trap.explanation}`
        });
        return true;
      }
    }

    // Hauptvariante Zug-für-Zug
    if (expectedMove && moveObj.san === expectedMove) {
      setGame(tempGame);
      setFen(tempGame.fen());
      const nextStep = lessonStep + 1;
      setLessonStep(nextStep);
      setSelectedSquare(null);
      setLegalTargets([]);
      playMoveSound(Boolean(moveObj.captured));

      if (nextStep >= currentLesson.mainLine.length) {
        setFeedbackMsg({
          type: 'success',
          text: `Lektion gemeistert! ${currentLesson.mainLineComment}`
        });
      } else {
        setFeedbackMsg({
          type: 'success',
          text: `Stark! ${moveObj.san} getroffen.`
        });

        // Automatischer Gegenzug nach kurzer Pause, wenn der Gegner dran ist
        const userSide = currentLesson.side === 'black' ? 'b' : 'w';
        if (
          tempGame.turn() !== userSide &&
          nextStep < currentLesson.mainLine.length
        ) {
          const replySan = currentLesson.mainLine[nextStep];
          setTimeout(() => {
            const replyChess = new Chess(tempGame.fen());
            const replyRes = replyChess.move(replySan);
            if (replyRes) {
              setGame(replyChess);
              setFen(replyChess.fen());
              setLessonStep(nextStep + 1);
            }
          }, 320);
        }
      }
      return true;
    }

    // Freier Analysezug außerhalb der Hauptlinie
    setGame(tempGame);
    setFen(tempGame.fen());
    setSelectedSquare(null);
    setLegalTargets([]);
    playMoveSound(Boolean(moveObj.captured));
    setFeedbackMsg({
      type: 'info',
      text: `Freier Analysezug (${moveObj.san}). Unten rechts zeigt dir der türkise Pfeil die Engine-Antwort.`
    });
    return true;
  };

  // Klick-zu-Klick Steuerung
  const handleSquareClick = ({ square }) => {
    if (selectedSquare) {
      if (selectedSquare === square) {
        setSelectedSquare(null);
        setLegalTargets([]);
        return;
      }
      const moved = attemptMove(selectedSquare, square);
      if (moved) return;
    }

    const piece = game.get(square);
    if (piece && piece.color === game.turn()) {
      setSelectedSquare(square);
      const moves = game.moves({ square, verbose: true });
      setLegalTargets(
        moves.map((m) => ({ square: m.to, isCapture: Boolean(m.captured) }))
      );
    } else {
      setSelectedSquare(null);
      setLegalTargets([]);
    }
  };

  // Drag & Drop Unterstützung
  const handlePieceDrop = ({ sourceSquare, targetSquare }) => {
    if (!targetSquare) return false;
    return attemptMove(sourceSquare, targetSquare);
  };

  // Stellung zurücksetzen
  const resetCurrentBoard = () => {
    if (activeArea === 'masters' && currentMasterGame) {
      const g = new Chess(currentMasterGame.startFen);
      setGame(g);
      setFen(g.fen());
      setMasterMoveIndex(0);
      setFeedbackMsg(null);
      return;
    }
    if (currentLesson) {
      const g = new Chess(currentLesson.fen);
      setGame(g);
      setFen(g.fen());
      setLessonStep(0);
      setTrapDemoActive(false);
      setTrapDemoStep(0);
      setSelectedSquare(null);
      setLegalTargets([]);
      setFeedbackMsg(null);
    }
  };

  // Fallen-Widerlegung live auf dem Brett abspielen
  const startTrapSimulation = () => {
    if (!currentLesson?.trap?.refutationLine) return;
    const g = new Chess(currentLesson.fen);
    setGame(g);
    setFen(g.fen());
    setTrapDemoActive(true);
    setTrapDemoStep(0);
    setFeedbackMsg({
      type: 'error',
      text: `Falle wird demonstriert: ${currentLesson.trap.title}`
    });
  };

  const stepTrapSimulation = () => {
    if (!currentLesson?.trap?.refutationLine) return;
    const line = currentLesson.trap.refutationLine;
    if (trapDemoStep >= line.length) return;
    const nextSan = line[trapDemoStep];
    const g = new Chess(game.fen());
    const res = g.move(nextSan);
    if (res) {
      setGame(g);
      setFen(g.fen());
      setTrapDemoStep((prev) => prev + 1);
      playMoveSound(Boolean(res.captured));
    }
  };

  // Meisterpartie Schritt vor/zurück
  const stepMasterGame = (delta) => {
    if (!currentMasterGame) return;
    const targetIdx = Math.max(
      0,
      Math.min(currentMasterGame.moves.length, masterMoveIndex + delta)
    );
    const g = new Chess(currentMasterGame.startFen);
    for (let i = 0; i < targetIdx; i++) {
      g.move(currentMasterGame.moves[i]);
    }
    setGame(g);
    setFen(g.fen());
    setMasterMoveIndex(targetIdx);
  };

  // PGN-Import verarbeiten
  const handleImportSubmit = () => {
    setImportError('');
    try {
      const imported = parsePgnStudyToLessons(importPgnText, importCategory);
      setCustomLessons((prev) => [...imported, ...prev]);

      // Direkt zur importierten Kategorie & ersten Lektion wechseln
      const targetCatObj = allCategories.find((c) => c.id === importCategory);
      if (targetCatObj) {
        setActiveArea(targetCatObj.area);
        setSelectedCategoryId(targetCatObj.id);
        setSelectedLessonId(imported[0].id);
      }

      setImportPgnText('');
      setShowImportModal(false);
    } catch (err) {
      setImportError(err.message || 'Fehler beim Importieren der PGN-Datei.');
    }
  };

  const handlePgnFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImportPgnText(String(ev.target?.result || ''));
    };
    reader.readAsText(file);
  };

  const handleDeleteCustomLesson = (lessonId) => {
    setCustomLessons((prev) => prev.filter((l) => l.id !== lessonId));
  };

  // Pfeile berechnen
  const boardArrows = useMemo(() => {
    if (!showArrows) return [];
    const arrows = [];

    const sanToArrow = (san, color) => {
      if (!san) return null;
      try {
        const tmp = new Chess(game.fen());
        const m = tmp.move(san);
        if (m) return { startSquare: m.from, endSquare: m.to, color };
      } catch {
        return null;
      }
      return null;
    };

    // Im Meisterpartien-Modus ausschließlich rote Pfeile
    if (activeArea === 'masters') {
      const nextMasterMove = currentMasterGame?.moves?.[masterMoveIndex];
      const redArrow = sanToArrow(nextMasterMove, '#ef4444');
      if (redArrow) arrows.push(redArrow);
      return arrows;
    }

    // Im Fallen-Demo-Modus roter Pfeil für die Widerlegung
    if (trapDemoActive && currentLesson?.trap?.refutationLine) {
      const nextTrapMove = currentLesson.trap.refutationLine[trapDemoStep];
      const redArrow = sanToArrow(nextTrapMove, '#ef4444');
      if (redArrow) arrows.push(redArrow);
      return arrows;
    }

    // Regulärer Lektionsmodus
    if (currentLesson && fen === currentLesson.fen && lessonStep === 0) {
      const mainArrow = sanToArrow(currentLesson.mainLine[0], '#22c55e');
      if (mainArrow) arrows.push(mainArrow);

      (currentLesson.alternatives || []).forEach((alt, idx) => {
        const altColor = idx === 0 ? '#3b82f6' : '#f97316';
        const altArrow = sanToArrow(alt.move, altColor);
        if (altArrow) arrows.push(altArrow);
      });
    } else if (
      currentLesson &&
      lessonStep > 0 &&
      lessonStep < currentLesson.mainLine.length
    ) {
      const nextArrow = sanToArrow(
        currentLesson.mainLine[lessonStep],
        '#22c55e'
      );
      if (nextArrow) arrows.push(nextArrow);
    } else if (engineEval?.bestMove) {
      // Türkiser Pfeil bei freier Analyse
      const from = engineEval.bestMove.slice(0, 2);
      const to = engineEval.bestMove.slice(2, 4);
      if (from && to) {
        arrows.push({ startSquare: from, endSquare: to, color: '#06b6d4' });
      }
    }

    return arrows;
  }, [
    showArrows,
    activeArea,
    currentMasterGame,
    masterMoveIndex,
    trapDemoActive,
    trapDemoStep,
    currentLesson,
    fen,
    lessonStep,
    game,
    engineEval
  ]);

  // Felder-Hervorhebungen (Klick-Auswahl + legale Zielfelder)
  const customSquareStyles = useMemo(() => {
    const styles = {};
    if (selectedSquare) {
      styles[selectedSquare] = {
        backgroundColor: 'rgba(250, 204, 21, 0.45)'
      };
    }
    legalTargets.forEach(({ square, isCapture }) => {
      styles[square] = isCapture
        ? {
            background:
              'radial-gradient(circle, rgba(239,68,68,0.65) 58%, transparent 62%)'
          }
        : {
            background:
              'radial-gradient(circle, rgba(34,197,94,0.55) 24%, transparent 28%)'
          };
    });
    return styles;
  }, [selectedSquare, legalTargets]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* HEADER */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-base sm:text-lg tracking-tight">
                SchachStrategie Masterclass
              </h1>
              <p className="text-xs text-slate-400">
                1500 → 2000+ Elo • Verifizierte Stellungen & PGN-Studien
              </p>
            </div>
          </div>

          {/* HAUPTNAVIGATION */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleAreaChange('midgame')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                activeArea === 'midgame'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Mittelspiel (6)
            </button>
            <button
              onClick={() => handleAreaChange('endgame')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                activeArea === 'endgame'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Endspiel (6)
            </button>
            <button
              onClick={() => handleAreaChange('masters')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                activeArea === 'masters'
                  ? 'bg-rose-600 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Meisterpartien
            </button>
            <button
              onClick={() => {
                setImportCategory(selectedCategoryId);
                setShowImportModal(true);
              }}
              className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 flex items-center gap-1.5 transition"
            >
              <Upload className="w-4 h-4" />
              PGN-Studie importieren
            </button>
          </div>
        </div>
      </header>

      {/* UNTERREITER-LEISTE (6 Mittelspiel oder 6 Endspiel) */}
      {activeArea !== 'masters' && (
        <div className="border-b border-slate-800 bg-slate-900/50 px-4 py-2.5 overflow-x-auto">
          <div className="max-w-7xl mx-auto flex items-center gap-2">
            {areaCategories.map((cat) => {
              const count = allLessons.filter(
                (l) => l.categoryId === cat.id
              ).length;
              const isSelected = cat.id === selectedCategoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-slate-800 border-emerald-500 text-emerald-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>{cat.title}</span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* HAUPTBEREICH */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LINKE SPALTE: SCHACHBRETT & STEUERUNG */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {/* Status- & Bewertungsleiste */}
          <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-slate-800 font-mono text-emerald-400">
                Eval: {engineEval?.scoreText || '0.0'}
              </span>
              <span className="text-slate-400">
                Am Zug:{' '}
                <strong className="text-slate-200">
                  {game.turn() === 'w' ? 'Weiß' : 'Schwarz'}
                </strong>
              </span>
            </div>
            <button
              onClick={() => setShowArrows((s) => !s)}
              className={`px-2.5 py-1 rounded-md font-medium transition ${
                showArrows
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {showArrows ? 'Pfeile: AN' : 'Pfeile: AUS'}
            </button>
          </div>

          {/* Schachbrett */}
          <div className="w-full max-w-[540px] mx-auto rounded-2xl overflow-hidden border-2 border-slate-800 shadow-2xl">
            <Chessboard
              options={{
                position: fen,
                boardOrientation,
                arrows: boardArrows,
                squareStyles: customSquareStyles,
                onSquareClick: handleSquareClick,
                onPieceDrop: handlePieceDrop,
                animationDurationInMs: 180
              }}
            />
          </div>

          {/* Steuerungsbuttons */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={resetCurrentBoard}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              Neu starten
            </button>
            <button
              onClick={() =>
                setBoardOrientation((o) => (o === 'white' ? 'black' : 'white'))
              }
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium flex items-center gap-1.5"
            >
              <FlipVertical className="w-4 h-4" />
              Brett drehen
            </button>

            {activeArea === 'masters' && (
              <>
                <button
                  onClick={() => stepMasterGame(-1)}
                  disabled={masterMoveIndex === 0}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-medium flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Zurück
                </button>
                <button
                  onClick={() => stepMasterGame(1)}
                  disabled={
                    masterMoveIndex >= (currentMasterGame?.moves?.length || 0)
                  }
                  className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-xs font-medium flex items-center gap-1"
                >
                  Meisterzug
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Feedback-Banner */}
          {feedbackMsg && (
            <div
              className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                feedbackMsg.type === 'success'
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                  : feedbackMsg.type === 'error'
                  ? 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                  : 'bg-sky-950/60 border-sky-500/40 text-sky-200'
              }`}
            >
              {feedbackMsg.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
              )}
              <span>{feedbackMsg.text}</span>
            </div>
          )}
        </div>

        {/* RECHTE SPALTE: WISSENS- & TRAININGSPANEL */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {activeArea === 'masters' ? (
            /* MEISTERPARTIEN-PANEL */
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-4">
              <div>
                <h2 className="text-base font-bold text-rose-400 flex items-center gap-2">
                  <Crown className="w-5 h-5" />
                  Meisterpartien-Replay (Nur rote Pfeile)
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Spiele die Züge der Großmeister direkt auf dem Brett nach –
                  der rote Pfeil zeigt den nächsten Meisterzug.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {allMasterGames.map((gm) => (
                  <button
                    key={gm.id}
                    onClick={() => setSelectedMasterGameId(gm.id)}
                    className={`p-3 rounded-xl border text-left transition ${
                      gm.id === currentMasterGame.id
                        ? 'bg-rose-950/40 border-rose-500/50 text-white'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-semibold text-sm">{gm.title}</div>
                    <div className="text-xs text-slate-400">{gm.subtitle}</div>
                  </button>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2">
                <div className="flex justify-between text-slate-400">
                  <span>
                    Fortschritt: Zug {masterMoveIndex} /{' '}
                    {currentMasterGame.moves.length}
                  </span>
                  {currentMasterGame.moves[masterMoveIndex] && (
                    <span className="text-rose-400 font-semibold">
                      Nächster Zug: {currentMasterGame.moves[masterMoveIndex]}
                    </span>
                  )}
                </div>
                {currentMasterGame.comments?.[masterMoveIndex] && (
                  <p className="text-amber-300 leading-relaxed pt-1 border-t border-slate-800">
                    {currentMasterGame.comments[masterMoveIndex]}
                  </p>
                )}
              </div>
            </div>
          ) : (
            /* LEKTIONS- & STRATEGIE-PANEL */
            <>
              {/* Lektions-Auswahl innerhalb des Reiters */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5">
                <div className="text-xs font-semibold text-slate-400 mb-2 flex items-center justify-between">
                  <span>
                    Stellungen in diesem Reiter ({categoryLessons.length})
                  </span>
                  <span className="text-emerald-400">
                    {
                      allCategories.find((c) => c.id === selectedCategoryId)
                        ?.badge
                    }
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-44 overflow-y-auto pr-1">
                  {categoryLessons.map((lesson) => {
                    const isCurrent = lesson.id === currentLesson?.id;
                    return (
                      <div
                        key={lesson.id}
                        className={`rounded-xl border p-2.5 text-xs transition flex items-start justify-between gap-2 ${
                          isCurrent
                            ? 'bg-emerald-950/40 border-emerald-500/60 text-white'
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <button
                          onClick={() => setSelectedLessonId(lesson.id)}
                          className="text-left flex-1"
                        >
                          <div className="font-semibold line-clamp-2">
                            {lesson.title}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {lesson.rating} •{' '}
                            {lesson.side === 'white' ? 'Weiß' : 'Schwarz'}
                          </div>
                        </button>
                        {lesson.isCustomImport && (
                          <button
                            onClick={() => handleDeleteCustomLesson(lesson.id)}
                            title="Importierte Lektion löschen"
                            className="text-slate-500 hover:text-rose-400 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Detail-Analyse zur gewählten Stellung */}
              {currentLesson && (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex-1 flex flex-col gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[11px] font-medium">
                        {currentLesson.rating}
                      </span>
                      <span className="text-xs text-slate-400">
                        Zug {Math.min(lessonStep + 1, currentLesson.mainLine.length)}{' '}
                        von {currentLesson.mainLine.length}
                      </span>
                    </div>
                    <h2 className="text-base font-bold mt-1.5">
                      {currentLesson.title}
                    </h2>
                  </div>

                  {/* 3 Tabs */}
                  <div className="flex gap-1.5 border-b border-slate-800 pb-2">
                    <button
                      onClick={() => setActiveTab('plan')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${
                        activeTab === 'plan'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <Compass className="w-3.5 h-3.5" />
                      Diagnose & Plan
                    </button>
                    <button
                      onClick={() => setActiveTab('traps')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${
                        activeTab === 'traps'
                          ? 'bg-rose-600 text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Abtausch & Fallen
                    </button>
                    <button
                      onClick={() => setActiveTab('arrows')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${
                        activeTab === 'arrows'
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      Pfeilfarben
                    </button>
                  </div>

                  {/* TAB 1: DIAGNOSE & PLAN */}
                  {activeTab === 'plan' && (
                    <div className="space-y-3 text-xs leading-relaxed">
                      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                        <div className="font-semibold text-emerald-400 mb-1 flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4" />
                          Stellungs-Diagnose
                        </div>
                        <p className="text-slate-200">
                          {currentLesson.diagnosis}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                        <div className="font-semibold text-amber-400 mb-1.5 flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4" />
                          Strategischer Schritt-für-Schritt-Plan
                        </div>
                        <ul className="space-y-1.5 text-slate-200">
                          {currentLesson.planSteps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-300">
                        <strong className="text-slate-200">
                          Bauernstruktur:
                        </strong>{' '}
                        {currentLesson.pawnStructure}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: ABTAUSCH & FALLEN */}
                  {activeTab === 'traps' && (
                    <div className="space-y-3 text-xs leading-relaxed">
                      {currentLesson.trap ? (
                        <div className="p-3.5 rounded-xl bg-rose-950/35 border border-rose-500/40 space-y-2.5">
                          <div className="font-bold text-rose-300 flex items-center gap-1.5">
                            <Swords className="w-4 h-4" />
                            {currentLesson.trap.title}
                          </div>
                          <p className="text-slate-200">
                            {currentLesson.trap.explanation}
                          </p>
                          {currentLesson.trap.refutationLine && (
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              {!trapDemoActive ? (
                                <button
                                  onClick={startTrapSimulation}
                                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium flex items-center gap-1.5"
                                >
                                  <Play className="w-3.5 h-3.5" />
                                  Falle auf dem Brett abspielen
                                </button>
                              ) : (
                                <>
                                  <button
                                    onClick={stepTrapSimulation}
                                    disabled={
                                      trapDemoStep >=
                                      currentLesson.trap.refutationLine.length
                                    }
                                    className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white font-medium"
                                  >
                                    Nächster Widerlegungszug (
                                    {trapDemoStep}/
                                    {currentLesson.trap.refutationLine.length})
                                  </button>
                                  <button
                                    onClick={resetCurrentBoard}
                                    className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200"
                                  >
                                    Zurück zur Lektion
                                  </button>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-slate-400">
                          Für diese Stellung ist keine spezielle Fallen-Linie hinterlegt.
                        </p>
                      )}

                      {currentLesson.alternatives?.length > 0 && (
                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                          <div className="font-semibold text-sky-400">
                            Spielbare Alternativen (werden ebenfalls akzeptiert!)
                          </div>
                          {currentLesson.alternatives.map((alt, idx) => (
                            <div
                              key={idx}
                              className="p-2 rounded-lg bg-slate-900 border border-slate-800"
                            >
                              <div className="font-semibold text-slate-200">
                                {alt.move} – {alt.label}
                              </div>
                              <p className="text-slate-400 mt-0.5">
                                {alt.explanation}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 3: PFEILFARBEN */}
                  {activeTab === 'arrows' && (
                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2.5">
                        <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 shrink-0" />
                        <div>
                          <strong className="text-emerald-300">
                            Grüner Pfeil:
                          </strong>{' '}
                          Objektiv bester Plan- oder Technikzug der Hauptlinie.
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2.5">
                        <span className="w-3.5 h-3.5 rounded-full bg-blue-500 shrink-0" />
                        <div>
                          <strong className="text-blue-300">
                            Blauer / Orangener Pfeil:
                          </strong>{' '}
                          Gute, spielbare strategische Alternativen (werden beim Ziehen ebenfalls akzeptiert).
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2.5">
                        <span className="w-3.5 h-3.5 rounded-full bg-rose-500 shrink-0" />
                        <div>
                          <strong className="text-rose-300">
                            Roter Pfeil:
                          </strong>{' '}
                          Meisterpartie-Zug (im Meisterpartien-Modus) oder Widerlegungszug in der Fallen-Simulation.
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2.5">
                        <span className="w-3.5 h-3.5 rounded-full bg-cyan-500 shrink-0" />
                        <div>
                          <strong className="text-cyan-300">
                            Türkiser Pfeil:
                          </strong>{' '}
                          Live-Empfehlung der Engine bei freien Analyse-Varianten.
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* PGN-STUDIEN-IMPORTER MODAL */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-amber-300 flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Lichess-Studie / PGN importieren
              </h3>
              <button
                onClick={() => setShowImportModal(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Exportiere eine Lichess-Studie als <strong>.pgn</strong> (inkl.{' '}
              <code>[FEN "..."]</code>, <code>{'{Kommentaren}'}</code> und{' '}
              <code>(Nebenvarianten)</code>) und füge sie hier ein. Die
              Stellungen werden automatisch geprüft und dauerhaft gespeichert.
            </p>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Ziel-Unterreiter wählen:
              </label>
              <select
                value={importCategory}
                onChange={(e) => setImportCategory(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-slate-100"
              >
                {allCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.area === 'midgame' ? 'Mittelspiel' : 'Endspiel'} →{' '}
                    {cat.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-slate-300">
                  PGN-Text einfügen oder .pgn-Datei hochladen:
                </label>
                <label className="text-xs text-amber-400 hover:underline cursor-pointer">
                  .pgn Datei wählen
                  <input
                    type="file"
                    accept=".pgn,.txt"
                    onChange={handlePgnFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <textarea
                rows={7}
                value={importPgnText}
                onChange={(e) => setImportPgnText(e.target.value)}
                placeholder={`[Event "Endspiel-Studie"]\n[FEN "4K3/4P1k1/8/8/8/8/r7/2R5 w - - 0 1"]\n\n1. Rc4 {Brückenbau auf der 4. Reihe!} Ra1 2. Kd7 *`}
                className="w-full rounded-xl bg-slate-950 border border-slate-700 p-3 text-xs font-mono text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            {importError && (
              <div className="p-2.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200">
                {importError}
              </div>
            )}

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-medium text-slate-300"
              >
                Abbrechen
              </button>
              <button
                onClick={handleImportSubmit}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold"
              >
                In App importieren
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}