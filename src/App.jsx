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
  X,
  Eye,
  EyeOff,
  HelpCircle
} from 'lucide-react';
import {
  MIDGAME_CATEGORIES,
  MIDGAME_LESSONS
} from './data/midgameCurriculum';
import {
  ENDGAME_CATEGORIES,
  ENDGAME_LESSONS
} from './data/endgameCurriculum';
import {
  OPENING_CATEGORIES,
  OPENING_LESSONS,
  UNIFIED_CATEGORIES,
  UNIFIED_MASTER_GAMES
} from './data/unifiedCurriculum';
import { StockfishManager } from './engine/offlineEngine';
import { parsePgnStudyToLessons } from './utils/pgnImporter';
import { CHESS_BOOK_CHAPTERS } from './data/chessBookTheory';

const STORAGE_KEY_CUSTOM_LESSONS = 'schach_strategie_custom_lessons_v1';

export default function App() {
  // Hauptbereich: 'openings' | 'midgame' | 'endgame' | 'masters'
  const [activeArea, setActiveArea] = useState('endgame');
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    'endgame-transformation'
  );
  const [selectedLessonId, setSelectedLessonId] = useState('trans-queen-trade');
  const [activeTab, setActiveTab] = useState('concept'); // 'concept' | 'plan' | 'traps' | 'arrows'
  const [showCatGuide, setShowCatGuide] = useState(true);

  // Buch-Theorie (Interaktives Lehrbuch im Forward-Chess-Stil)
  const [selectedChapterId, setSelectedChapterId] = useState(
    CHESS_BOOK_CHAPTERS[0]?.id || 'ch-1-imbalances'
  );
  const [activeBookDiagram, setActiveBookDiagram] = useState(null);
  const [bookMoveIdx, setBookMoveIdx] = useState(0);
  const [readChapters, setReadChapters] = useState(() => {
    try {
      const saved = localStorage.getItem('schach_book_read_chapters_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Eigene importierte PGN-Lektionen (Schritt 3)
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
  const [fen, setFen] = useState(() => new Chess().fen());
  const [moveHistory, setMoveHistory] = useState([]);
  const [boardOrientation, setBoardOrientation] = useState('white');
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalTargets, setLegalTargets] = useState([]);

  // Lern- vs. Prüfungs-Modus (Selbst-Denken)
  const [examMode, setExamMode] = useState(false);
  const [hintRevealed, setHintRevealed] = useState(false);
  const [showArrows, setShowArrows] = useState(true);

  // Unterverwandlungs-Auswahl (z.B. Saavedra c8=T!)
  const [pendingPromotion, setPendingPromotion] = useState(null); // { from, to }

  // Lektions-Fortschritt & Fallen-Simulation
  const [lessonStep, setLessonStep] = useState(0);
  const [feedbackMsg, setFeedbackMsg] = useState(null);
  const [trapDemoActive, setTrapDemoActive] = useState(false);
  const [trapDemoStep, setTrapDemoStep] = useState(0);

  // Meisterpartien-Modus
  const [selectedMasterGameId, setSelectedMasterGameId] = useState(
    UNIFIED_MASTER_GAMES[0]?.id || 'gm-capablanca-tartakower'
  );
  const [masterMoveIndex, setMasterMoveIndex] = useState(0);

  // Engine-Bewertung (StockfishManager)
  const [engineEval, setEngineEval] = useState({
    evalText: '+0.0',
    numericEval: 0,
    bestMove: null,
    source: 'Offline'
  });

  const stockfishRef = useRef(null);
  const audioCtxRef = useRef(null);

  useEffect(() => {
    const sf = new StockfishManager();
    stockfishRef.current = sf;
    return () => sf.destroy();
  }, []);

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

  const areaCategories = useMemo(() => {
    if (activeArea === 'openings') return OPENING_CATEGORIES;
    if (activeArea === 'midgame') return MIDGAME_CATEGORIES;
    if (activeArea === 'endgame') return ENDGAME_CATEGORIES;
    return [];
  }, [activeArea]);

  const allLessons = useMemo(
    () => [
      ...OPENING_LESSONS,
      ...MIDGAME_LESSONS,
      ...ENDGAME_LESSONS,
      ...customLessons
    ],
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

  const currentCategory = useMemo(
    () => UNIFIED_CATEGORIES.find((c) => c.id === selectedCategoryId),
    [selectedCategoryId]
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        'schach_book_read_chapters_v1',
        JSON.stringify(readChapters)
      );
    } catch {
      // Ignorieren
    }
  }, [readChapters]);

  const currentBookChapter = useMemo(
    () =>
      CHESS_BOOK_CHAPTERS.find((ch) => ch.id === selectedChapterId) ||
      CHESS_BOOK_CHAPTERS[0],
    [selectedChapterId]
  );

  // Lädt ein Diagramm aus dem Buch direkt aufs Brett (Forward-Chess-Funktion)
  const jumpToBookMove = (diagram, targetMoveIndex) => {
    if (!diagram) return;
    const g = new Chess();
    try {
      g.load(diagram.fen);
    } catch {
      g.reset();
    }
    const hist = [];
    const safeIdx = Math.max(0, Math.min(diagram.moves.length, targetMoveIndex));
    for (let i = 0; i < safeIdx; i++) {
      const m = g.move(diagram.moves[i]);
      if (m) hist.push(m.san);
    }
    setActiveBookDiagram(diagram);
    setBookMoveIdx(safeIdx);
    setGame(g);
    setFen(g.fen());
    setMoveHistory(hist);
    setBoardOrientation(g.turn() === 'b' && safeIdx === 0 ? 'black' : 'white');
    setSelectedSquare(null);
    setLegalTargets([]);
    setFeedbackMsg({
      type: 'info',
      text:
        safeIdx === 0
          ? `Diagramm geladen: ${diagram.title}`
          : `Buch-Stellung nach Zug ${safeIdx} (${hist[hist.length - 1]}) – du kannst jetzt frei mit Stockfish weiteranalysieren!`
    });
  };

  // Beim Kapitelwechsel automatisch das erste Diagramm des Kapitels aufs Brett laden
  useEffect(() => {
    if (activeArea !== 'book' || !currentBookChapter) return;
    const firstDiagSection = currentBookChapter.sections.find((s) => s.diagram);
    if (firstDiagSection?.diagram) {
      jumpToBookMove(firstDiagSection.diagram, 0);
    }
  }, [activeArea, currentBookChapter]);

  const toggleChapterRead = (chId) => {
    setReadChapters((prev) =>
      prev.includes(chId) ? prev.filter((id) => id !== chId) : [...prev, chId]
    );
  };

  const currentMasterGame = useMemo(
    () =>
      UNIFIED_MASTER_GAMES.find((g) => g.id === selectedMasterGameId) ||
      UNIFIED_MASTER_GAMES[0],
    [selectedMasterGameId]
  );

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
      osc.frequency.setValueAtTime(isCapture ? 220 : 340, ctx.currentTime);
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
    if (activeArea === 'masters' || activeArea === 'book' || !currentLesson) return;

    const newGame = new Chess();
    try {
      newGame.load(currentLesson.fen);
    } catch {
      newGame.reset();
    }
    setGame(newGame);
    setFen(newGame.fen());
    setMoveHistory([]);
    setBoardOrientation(currentLesson.side || 'white');
    setLessonStep(0);
    setHintRevealed(false);
    setTrapDemoActive(false);
    setTrapDemoStep(0);
    setSelectedSquare(null);
    setLegalTargets([]);
    setPendingPromotion(null);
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
    setMoveHistory([]);
    setBoardOrientation('white');
    setMasterMoveIndex(0);
    setSelectedSquare(null);
    setLegalTargets([]);
    setPendingPromotion(null);
    setFeedbackMsg(null);
  }, [currentMasterGame, activeArea]);

  // Stockfish-Analyse im Hintergrund
  useEffect(() => {
    if (stockfishRef.current) {
      stockfishRef.current.analyze(fen, (res) => {
        if (res) setEngineEval(res);
      });
    }
  }, [fen]);

  const handleAreaChange = (area) => {
    setActiveArea(area);
    const cats =
      area === 'openings'
        ? OPENING_CATEGORIES
        : area === 'midgame'
        ? MIDGAME_CATEGORIES
        : area === 'endgame'
        ? ENDGAME_CATEGORIES
        : [];
    if (cats.length > 0) {
      setSelectedCategoryId(cats[0].id);
      const firstLesson = allLessons.find((l) => l.categoryId === cats[0].id);
      if (firstLesson) setSelectedLessonId(firstLesson.id);
    }
  };

  const handleCategoryChange = (catId) => {
    setSelectedCategoryId(catId);
    const firstLesson = allLessons.find((l) => l.categoryId === catId);
    if (firstLesson) setSelectedLessonId(firstLesson.id);
  };

  // Prüfen ob Zug eine Bauernumwandlung ist
  const isPromotionMove = (from, to) => {
    const piece = game.get(from);
    if (!piece || piece.type !== 'p') return false;
    const targetRank = to[1];
    return (
      (piece.color === 'w' && targetRank === '8') ||
      (piece.color === 'b' && targetRank === '1')
    );
  };

  // Zug ausführen
  const executeMove = (from, to, promotionPiece = 'q') => {
    const tempGame = new Chess(game.fen());
    const moveObj = tempGame.move({ from, to, promotion: promotionPiece });
    if (!moveObj) return false;

    // 1. MEISTERPARTIEN-MODUS
    if (activeArea === 'masters') {
      const expectedSan = currentMasterGame.moves[masterMoveIndex];
      if (!expectedSan) return false;

      if (moveObj.san === expectedSan) {
        setGame(tempGame);
        setFen(tempGame.fen());
        setMoveHistory((prev) => [...prev, moveObj.san]);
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

    // 2. FALLEN-SIMULATION
    if (trapDemoActive && currentLesson?.trap?.refutationLine) {
      const expectedTrapMove = currentLesson.trap.refutationLine[trapDemoStep];
      if (expectedTrapMove && moveObj.san === expectedTrapMove) {
        setGame(tempGame);
        setFen(tempGame.fen());
        setMoveHistory((prev) => [...prev, moveObj.san]);
        setTrapDemoStep((prev) => prev + 1);
        setSelectedSquare(null);
        setLegalTargets([]);
        playMoveSound(Boolean(moveObj.captured));
        return true;
      }
    }

    // 2B. BUCH-THEORIE-MODUS (Freies Ausprobieren mit Stockfish-Analyse)
    if (activeArea === 'book') {
      setGame(tempGame);
      setFen(tempGame.fen());
      setMoveHistory((prev) => [...prev, moveObj.san]);
      setSelectedSquare(null);
      setLegalTargets([]);
      playMoveSound(Boolean(moveObj.captured));
      setFeedbackMsg({
        type: 'info',
        text: `Freie Analyse im Buch-Modus (${moveObj.san}). Stockfish zeigt dir die Live-Bewertung.`
      });
      return true;
    }

    // 3. REGULÄRE LEKTION
    if (!currentLesson) return false;
    const expectedMove = currentLesson.mainLine[lessonStep];

    if (lessonStep === 0 && moveObj.san !== expectedMove) {
      const acceptedList = currentLesson.acceptedFirstMoves || [];
      const matchingAlt = (currentLesson.alternatives || []).find(
        (alt) => alt.move === moveObj.san
      );

      if (acceptedList.includes(moveObj.san) || matchingAlt) {
        setGame(tempGame);
        setFen(tempGame.fen());
        setMoveHistory((prev) => [...prev, moveObj.san]);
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

      if (currentLesson.trap && moveObj.san === currentLesson.trap.move) {
        setGame(tempGame);
        setFen(tempGame.fen());
        setMoveHistory((prev) => [...prev, moveObj.san]);
        setSelectedSquare(null);
        setLegalTargets([]);
        setHintRevealed(true);
        playMoveSound(Boolean(moveObj.captured));
        setFeedbackMsg({
          type: 'error',
          text: `${currentLesson.trap.title}: ${currentLesson.trap.explanation}`
        });
        return true;
      }
    }

    if (expectedMove && moveObj.san === expectedMove) {
      setGame(tempGame);
      setFen(tempGame.fen());
      setMoveHistory((prev) => [...prev, moveObj.san]);
      const nextStep = lessonStep + 1;
      setLessonStep(nextStep);
      setHintRevealed(false);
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

        // Automatischer Gegenzug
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
              setMoveHistory((prev) => [...prev, replyRes.san]);
              setLessonStep(nextStep + 1);
            }
          }, 320);
        }
      }
      return true;
    }

    // Im Prüfungs-Modus bei falschem Zug Hinweis geben
    if (examMode && expectedMove) {
      setHintRevealed(true);
      setFeedbackMsg({
        type: 'warning',
        text: `Nicht ganz! ${moveObj.san} weicht vom Hauptplan ab – der grüne Pfeil zeigt dir jetzt den Tipp.`
      });
      return false;
    }

    setGame(tempGame);
    setFen(tempGame.fen());
    setMoveHistory((prev) => [...prev, moveObj.san]);
    setSelectedSquare(null);
    setLegalTargets([]);
    playMoveSound(Boolean(moveObj.captured));
    setFeedbackMsg({
      type: 'info',
      text: `Freier Analysezug (${moveObj.san}). Der türkise Pfeil zeigt die Stockfish-Empfehlung.`
    });
    return true;
  };

  const attemptMove = (from, to) => {
    // Prüfen ob legaler Zug
    const legalMoves = game.moves({ square: from, verbose: true });
    const isLegal = legalMoves.some((m) => m.to === to);
    if (!isLegal) return false;

    if (isPromotionMove(from, to)) {
      setPendingPromotion({ from, to });
      return false;
    }
    return executeMove(from, to, 'q');
  };

  const handlePromotionChoice = (piece) => {
    if (!pendingPromotion) return;
    const { from, to } = pendingPromotion;
    setPendingPromotion(null);
    executeMove(from, to, piece);
  };

  const handleSquareClick = ({ square }) => {
    if (selectedSquare) {
      if (selectedSquare === square) {
        setSelectedSquare(null);
        setLegalTargets([]);
        return;
      }
      const moved = attemptMove(selectedSquare, square);
      if (moved || isPromotionMove(selectedSquare, square)) return;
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

  const handlePieceDrop = ({ sourceSquare, targetSquare }) => {
    if (!targetSquare) return false;
    return attemptMove(sourceSquare, targetSquare);
  };

  const resetCurrentBoard = () => {
    if (activeArea === 'masters' && currentMasterGame) {
      const g = new Chess(currentMasterGame.startFen);
      setGame(g);
      setFen(g.fen());
      setMoveHistory([]);
      setMasterMoveIndex(0);
      setFeedbackMsg(null);
      return;
    }
    if (currentLesson) {
      const g = new Chess(currentLesson.fen);
      setGame(g);
      setFen(g.fen());
      setMoveHistory([]);
      setLessonStep(0);
      setHintRevealed(false);
      setTrapDemoActive(false);
      setTrapDemoStep(0);
      setSelectedSquare(null);
      setLegalTargets([]);
      setPendingPromotion(null);
      setFeedbackMsg(null);
    }
  };

  const startTrapSimulation = () => {
    if (!currentLesson?.trap?.refutationLine) return;
    const g = new Chess(currentLesson.fen);
    setGame(g);
    setFen(g.fen());
    setMoveHistory([]);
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
      setMoveHistory((prev) => [...prev, res.san]);
      setTrapDemoStep((prev) => prev + 1);
      playMoveSound(Boolean(res.captured));
    }
  };

  const stepMasterGame = (delta) => {
    if (!currentMasterGame) return;
    const targetIdx = Math.max(
      0,
      Math.min(currentMasterGame.moves.length, masterMoveIndex + delta)
    );
    const g = new Chess(currentMasterGame.startFen);
    const hist = [];
    for (let i = 0; i < targetIdx; i++) {
      const m = g.move(currentMasterGame.moves[i]);
      if (m) hist.push(m.san);
    }
    setGame(g);
    setFen(g.fen());
    setMoveHistory(hist);
    setMasterMoveIndex(targetIdx);
  };

  const handleImportSubmit = () => {
    setImportError('');
    try {
      const imported = parsePgnStudyToLessons(importPgnText, importCategory);
      setCustomLessons((prev) => [...imported, ...prev]);

      const targetCatObj = UNIFIED_CATEGORIES.find(
        (c) => c.id === importCategory
      );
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

    if (activeArea === 'masters') {
      const nextMasterMove = currentMasterGame?.moves?.[masterMoveIndex];
      const redArrow = sanToArrow(nextMasterMove, '#ef4444');
      if (redArrow) arrows.push(redArrow);
      return arrows;
    }

    if (trapDemoActive && currentLesson?.trap?.refutationLine) {
      const nextTrapMove = currentLesson.trap.refutationLine[trapDemoStep];
      const redArrow = sanToArrow(nextTrapMove, '#ef4444');
      if (redArrow) arrows.push(redArrow);
      return arrows;
    }

    if (activeArea === 'book') {
      if (activeBookDiagram && bookMoveIdx < activeBookDiagram.moves.length) {
        const nextBookMove = activeBookDiagram.moves[bookMoveIdx];
        const bookArrow = sanToArrow(nextBookMove, '#818cf8');
        if (bookArrow) arrows.push(bookArrow);
      } else if (engineEval?.bestMove?.from && engineEval?.bestMove?.to) {
        arrows.push({
          startSquare: engineEval.bestMove.from,
          endSquare: engineEval.bestMove.to,
          color: '#06b6d4'
        });
      }
      return arrows;
    }

    // Im Prüfungs-Modus erst Pfeile zeigen, wenn Tipp angefordert wurde
    if (examMode && !hintRevealed) {
      return [];
    }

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
    } else if (engineEval?.bestMove?.from && engineEval?.bestMove?.to) {
      arrows.push({
        startSquare: engineEval.bestMove.from,
        endSquare: engineEval.bestMove.to,
        color: '#06b6d4'
      });
    }

    return arrows;
  }, [
    showArrows,
    examMode,
    hintRevealed,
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

  // Bewertungsbalken-Prozent (Weiß-Anteil)
  const whiteBarPercent = useMemo(() => {
    const val = Number(engineEval?.numericEval || 0);
    const clamped = Math.max(-8, Math.min(8, val));
    return Math.round(((clamped + 8) / 16) * 100);
  }, [engineEval]);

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
                1500 → 2000+ Elo • Eröffnungen, Mittelspiel, Endspiel & PGN-Studien
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleAreaChange('openings')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                activeArea === 'openings'
                  ? 'bg-sky-500 text-slate-950 font-bold shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Eröffnungen
            </button>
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
              onClick={() => setActiveArea('book')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1.5 transition ${
                activeArea === 'book'
                  ? 'bg-indigo-600 text-white font-bold shadow'
                  : 'bg-slate-800 text-indigo-300 hover:bg-slate-700'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Buch-Theorie (8)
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

      {/* UNTERREITER-LEISTE */}
      {activeArea !== 'masters' && activeArea !== 'book' && (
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
        {/* LINKE SPALTE */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {/* Status- & Bewertungsleiste */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-800 font-mono text-emerald-400 font-bold">
                  {engineEval?.evalText || '+0.0'}
                </span>
                <span className="text-slate-400">
                  ({engineEval?.source || 'Offline'}) • Am Zug:{' '}
                  <strong className="text-slate-200">
                    {game.turn() === 'w' ? 'Weiß' : 'Schwarz'}
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {activeArea !== 'masters' && activeArea !== 'book' && (
                  <button
                    onClick={() => {
                      setExamMode((m) => !m);
                      setHintRevealed(false);
                    }}
                    className={`px-2.5 py-1 rounded-md font-medium flex items-center gap-1 transition ${
                      examMode
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {examMode ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                    {examMode ? 'Prüfungs-Modus' : 'Lern-Modus'}
                  </button>
                )}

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
            </div>

            {/* Visueller Stockfish-Bewertungsbalken */}
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden flex">
              <div
                className="bg-slate-100 transition-all duration-300"
                style={{ width: `${whiteBarPercent}%` }}
              />
              <div className="flex-1 bg-slate-700" />
            </div>
          </div>

          {/* Schachbrett */}
          <div className="w-full max-w-[540px] mx-auto rounded-2xl overflow-hidden border-2 border-slate-800 shadow-2xl relative">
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

          {/* Zugliste (Move History) */}
          {moveHistory.length > 0 && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-300 overflow-x-auto whitespace-nowrap">
              <span className="text-slate-500 mr-2">Züge:</span>
              {moveHistory.map((m, idx) => (
                <span key={idx} className="mr-1.5">
                  {idx % 2 === 0 && (
                    <span className="text-slate-500 mr-0.5">
                      {Math.floor(idx / 2) + 1}.
                    </span>
                  )}
                  <span className="text-slate-100">{m}</span>
                </span>
              ))}
            </div>
          )}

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

            {activeArea !== 'masters' && examMode && !hintRevealed && (
              <button
                onClick={() => setHintRevealed(true)}
                className="px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-medium flex items-center gap-1.5"
              >
                <HelpCircle className="w-4 h-4" />
                Tipp anzeigen
              </button>
            )}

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

        {/* RECHTE SPALTE */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {activeArea === 'book' ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-4">
              {/* Buch-Kopfzeile & Fortschritt */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <h2 className="text-base font-bold text-indigo-300 flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Interaktives Schach-Lehrbuch (Forward-Chess-Stil)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Lies die Theorie wie in einem echten Buch – klicke auf jeden Zug im Text, um ihn live auf dem Brett zu sehen!
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold">
                  {readChapters.length} / {CHESS_BOOK_CHAPTERS.length} Kapitel gelesen
                </span>
              </div>

              {/* Kapitel-Auswahl */}
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {CHESS_BOOK_CHAPTERS.map((ch) => {
                  const isSel = ch.id === currentBookChapter.id;
                  const isRead = readChapters.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      onClick={() => setSelectedChapterId(ch.id)}
                      className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium border transition flex items-center gap-1.5 ${
                        isSel
                          ? 'bg-indigo-600 border-indigo-400 text-white shadow'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <span>Kap. {ch.number}</span>
                      {isRead && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Aktuelles Buch-Kapitel */}
              {currentBookChapter && (
                <div className="space-y-4 max-h-[640px] overflow-y-auto pr-1 text-xs leading-relaxed">
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-semibold text-[11px]">
                        Kapitel {currentBookChapter.number} • {currentBookChapter.area}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {currentBookChapter.authors} • Lesezeit: {currentBookChapter.readingTime}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-white">
                      {currentBookChapter.title}
                    </h3>
                    <p className="text-slate-200 leading-relaxed">
                      {currentBookChapter.intro}
                    </p>
                  </div>

                  {currentBookChapter.sections.map((sec, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3"
                    >
                      <h4 className="text-sm font-bold text-amber-300">
                        {sec.heading}
                      </h4>
                      <p className="text-slate-200 leading-relaxed">
                        {sec.body}
                      </p>

                      {sec.keyTakeaway && (
                        <div className="p-3 rounded-xl bg-emerald-950/35 border border-emerald-500/40 text-emerald-200 flex items-start gap-2">
                          <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                          <span>
                            <strong>Merksatz:</strong> {sec.keyTakeaway}
                          </span>
                        </div>
                      )}

                      {sec.diagram && (
                        <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/40 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold text-indigo-300">
                              {sec.diagram.title}
                            </span>
                            <button
                              onClick={() => jumpToBookMove(sec.diagram, 0)}
                              className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold flex items-center gap-1"
                            >
                              <Play className="w-3 h-3" />
                              Auf Brett laden
                            </button>
                          </div>

                          {/* Klickbare Züge direkt im Buchtext! */}
                          <div className="flex flex-wrap gap-1.5">
                            {sec.diagram.moves.map((mv, mIdx) => {
                              const isActiveMove =
                                activeBookDiagram?.title === sec.diagram.title &&
                                bookMoveIdx === mIdx + 1;
                              return (
                                <button
                                  key={mIdx}
                                  onClick={() =>
                                    jumpToBookMove(sec.diagram, mIdx + 1)
                                  }
                                  className={`px-2 py-1 rounded-md font-mono text-xs transition ${
                                    isActiveMove
                                      ? 'bg-indigo-500 text-white font-bold shadow'
                                      : 'bg-slate-900 hover:bg-slate-800 text-indigo-200 border border-slate-700'
                                  }`}
                                >
                                  {mIdx % 2 === 0
                                    ? `${Math.floor(mIdx / 2) + 1}. `
                                    : ''}
                                  {mv}
                                </button>
                              );
                            })}
                          </div>
                          <p className="text-[11px] text-slate-300">
                            {sec.diagram.caption}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Kapitel-Checkliste & Gelesen-Button */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
                    <div className="font-bold text-emerald-400">
                      Checkliste für deine nächste Partie:
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-200">
                      {currentBookChapter.checklist.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => toggleChapterRead(currentBookChapter.id)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                          readChapters.includes(currentBookChapter.id)
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {readChapters.includes(currentBookChapter.id)
                          ? 'Kapitel abgeschlossen'
                          : 'Als gelesen markieren'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : activeArea === 'masters' ? (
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

              <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto pr-1">
                {UNIFIED_MASTER_GAMES.map((gm) => (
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
            <>
              {currentCategory?.categoryGuide && (
                <div className="bg-indigo-950/35 border border-indigo-500/35 rounded-2xl p-3.5 text-xs space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-bold text-indigo-300 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 shrink-0" />
                      <span>{currentCategory.categoryGuide.title}</span>
                    </div>
                    <button
                      onClick={() => setShowCatGuide((s) => !s)}
                      className="text-[11px] text-indigo-300 hover:underline shrink-0"
                    >
                      {showCatGuide ? 'Ausblenden' : 'Lerntext lesen'}
                    </button>
                  </div>
                  {showCatGuide && (
                    <div className="space-y-2 text-slate-200 leading-relaxed">
                      <p>{currentCategory.categoryGuide.summary}</p>
                      {currentCategory.categoryGuide.rules?.length > 0 && (
                        <ul className="list-disc pl-4 space-y-1 text-indigo-200/90">
                          {currentCategory.categoryGuide.rules.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5">
                <div className="text-xs font-semibold text-slate-400 mb-2 flex items-center justify-between">
                  <span>
                    Stellungen in diesem Reiter ({categoryLessons.length})
                  </span>
                  <span className="text-emerald-400">
                    {
                      UNIFIED_CATEGORIES.find(
                        (c) => c.id === selectedCategoryId
                      )?.badge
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

              {currentLesson && (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex-1 flex flex-col gap-3">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[11px] font-medium">
                          {currentLesson.rating}
                        </span>
                        {currentLesson.goalLabel && (
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-bold border ${
                              currentLesson.goalType === 'draw'
                                ? 'bg-sky-500/15 text-sky-300 border-sky-500/40'
                                : currentLesson.goalType === 'win'
                                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                                : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                            }`}
                          >
                            {currentLesson.goalLabel}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-400">
                        Zug{' '}
                        {Math.min(
                          lessonStep + 1,
                          currentLesson.mainLine.length
                        )}{' '}
                        von {currentLesson.mainLine.length}
                      </span>
                    </div>
                    <h2 className="text-base font-bold mt-1.5">
                      {currentLesson.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-b border-slate-800 pb-2">
                    <button
                      onClick={() => setActiveTab('concept')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${
                        activeTab === 'concept'
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Konzept & Lerntext
                    </button>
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

                  {activeTab === 'concept' && (
                    <div className="space-y-3 text-xs leading-relaxed">
                      {currentLesson.conceptGuide ? (
                        <>
                          <div className="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/40 space-y-2">
                            <div className="font-bold text-indigo-300 flex items-center gap-1.5">
                              <BookOpen className="w-4 h-4 shrink-0" />
                              <span>{currentLesson.conceptGuide.title}</span>
                            </div>
                            <p className="text-slate-100 leading-relaxed">
                              {currentLesson.conceptGuide.explanation}
                            </p>
                          </div>

                          {currentLesson.conceptGuide.rules?.length > 0 && (
                            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                              <div className="font-semibold text-amber-400 flex items-center gap-1.5">
                                <Sparkles className="w-4 h-4" />
                                Merkregeln für deine Partien
                              </div>
                              <ul className="list-disc pl-4 space-y-1.5 text-slate-200">
                                {currentLesson.conceptGuide.rules.map(
                                  (rule, idx) => (
                                    <li key={idx}>{rule}</li>
                                  )
                                )}
                              </ul>
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
                          {currentLesson.diagnosis}
                        </div>
                      )}
                    </div>
                  )}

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
                          Live-Empfehlung von Stockfish / Offline-Engine bei freien Analyse-Varianten.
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

      {/* UNTERVERWANDLUNGS-MODAL (Promotion Picker) */}
      {pendingPromotion && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 max-w-xs w-full space-y-4 text-center shadow-2xl">
            <h3 className="text-sm font-bold text-amber-300">
              Bauernumwandlung wählen
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { key: 'q', label: 'Dame (D)' },
                { key: 'r', label: 'Turm (T)' },
                { key: 'b', label: 'Läufer (L)' },
                { key: 'n', label: 'Springer (S)' }
              ].map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => handlePromotionChoice(opt.key)}
                  className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-emerald-600 text-slate-100 text-xs font-bold transition"
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setPendingPromotion(null)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Abbrechen
            </button>
          </div>
        </div>
      )}

      {/* PGN-STUDIEN-IMPORTER MODAL (Schritt 3) */}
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
                {UNIFIED_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.area === 'openings'
                      ? 'Eröffnungen'
                      : cat.area === 'midgame'
                      ? 'Mittelspiel'
                      : 'Endspiel'}{' '}
                    → {cat.title}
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
