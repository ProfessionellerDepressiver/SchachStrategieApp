import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import {
  Crown,
  Swords,
  Brain,
  BookOpen,
  Upload,
  RotateCcw,
  Undo2,
  FlipVertical,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Play,
  Trash2,
  X,
  HelpCircle,
  Target,
  Flame,
  ShieldAlert,
  Zap,
  Timer,
  Eye,
  Palette,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';
import { SPARRING_ENDGAMES } from './data/sparringEndgames';
import { STRATEGY_QUIZZES } from './data/strategyQuizzes';
import { CHESS_BOOK_CHAPTERS } from './data/chessBookTheory';
import {
  BLUNDER_PREVENTER_DRILLS,
  SOLITAIRE_GAMES
} from './data/drillsAndSolitaire';
import { StockfishManager } from './engine/offlineEngine';
import { parsePgnStudyToLessons } from './utils/pgnImporter';
import { analyzeOwnGame, MOVE_CLASS_META } from './utils/gameBlunderScanner';

const LS_SPARRING_DONE = 'schach_v3_sparring_done';
const LS_QUIZ_SRS = 'schach_v3_quiz_srs';
const LS_WOODPECKER = 'schach_v3_woodpecker';
const LS_BOOK_READ = 'schach_v3_book_read';
const LS_CUSTOM_PGN = 'schach_v3_custom_pgn';
const LS_BLUNDER_PUZZLES = 'schach_v3_blunder_puzzles';
const LS_GAME_REVIEW = 'schach_v3_game_review';
const LS_THEME = 'schach_v3_board_theme';

const BOARD_THEMES = {
  walnut: {
    name: 'Walnuss-Salon',
    light: '#f0d9b5',
    dark: '#b58863',
    frameClass: 'wood-board-walnut'
  },
  oak: {
    name: 'Honig-Eiche',
    light: '#f5e6cc',
    dark: '#c29b61',
    frameClass: 'wood-board-oak'
  },
  slate: {
    name: 'Schiefer-Modern',
    light: '#e2e8f0',
    dark: '#64748b',
    frameClass: 'wood-board-slate'
  }
};

export default function App() {
  // 5 klare Haupt-Modi: 'sparring' | 'quiz' | 'drills' | 'book' | 'pgn'
  const [mode, setMode] = useState('sparring');

  // --- HOLZ-SALON-DESIGN (Feature 6) ---
  const [boardTheme, setBoardTheme] = useState(() => {
    try {
      return localStorage.getItem(LS_THEME) || 'walnut';
    } catch {
      return 'walnut';
    }
  });

  // --- GEMEINSAMER BRETT-STATE ---
  const [game, setGame] = useState(() => new Chess());
  const [fen, setFen] = useState(() => new Chess().fen());
  const [fenHistory, setFenHistory] = useState([]);
  const [moveHistory, setMoveHistory] = useState([]);
  const [boardOrientation, setBoardOrientation] = useState('white');
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalTargets, setLegalTargets] = useState([]);
  const [pendingPromotion, setPendingPromotion] = useState(null);
  const [feedback, setFeedback] = useState(null);

  // --- FEATURE 3: SELBST ZIEHEN (Freies Ziehen für Weiß & Schwarz mit Engine-Pfeil) ---
  const [freePlayMode, setFreePlayMode] = useState(false);

  // --- STOCKFISH ENGINE ---
  const [engineEval, setEngineEval] = useState({
    evalText: '+0.0',
    numericEval: 0,
    bestMove: null,
    source: 'Offline'
  });
  const stockfishRef = useRef(null);
  const audioCtxRef = useRef(null);

  // --- MODUS 1: ENDSPIEL-SPARRING + ADVANTAGE CAPITALIZATION + SCHWIERIGKEIT ---
  const [sparringGroup, setSparringGroup] = useState('Alle');
  const [sparringDifficulty, setSparringDifficulty] = useState('turnier'); // 'club' | 'turnier' | 'max'
  const [selectedSparringId, setSelectedSparringId] = useState(
    SPARRING_ENDGAMES[0].id
  );
  const [sparringDone, setSparringDone] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_SPARRING_DONE) || '[]');
    } catch {
      return [];
    }
  });
  const [isEngineThinking, setIsEngineThinking] = useState(false);
  const [blunderAlert, setBlunderAlert] = useState(null);
  const [showSparringHint, setShowSparringHint] = useState(false);
  const [userMovesCount, setUserMovesCount] = useState(0);
  const preMoveEvalRef = useRef(null);
  const lastStockfishFenRef = useRef(null);
  const waitingBlunderCheckRef = useRef(false);
  const engineMoveTimerRef = useRef(null);

  // --- MODUS 2: PLAN-QUIZ + WOODPECKER-ZYKLUS (Feature 2) ---
  const [quizFilter, setQuizFilter] = useState('Alle');
  const [selectedQuizId, setSelectedQuizId] = useState(STRATEGY_QUIZZES[0].id);
  const [quizPhase, setQuizPhase] = useState('plan'); // 'plan' | 'move' | 'done'
  const [chosenOptionId, setChosenOptionId] = useState(null);
  const [quizHadMistake, setQuizHadMistake] = useState(false);
  const [showQuizHint, setShowQuizHint] = useState(false);
  const [showPlanHint, setShowPlanHint] = useState(false);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizSrs, setQuizSrs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_QUIZ_SRS) || '{}');
    } catch {
      return {};
    }
  });
  const [woodpecker, setWoodpecker] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem(LS_WOODPECKER) || 'null') || {
          cycle: 1,
          solvedIds: [],
          correctFirstTry: 0,
          bestTimeSec: null,
          active: false
        }
      );
    } catch {
      return {
        cycle: 1,
        solvedIds: [],
        correctFirstTry: 0,
        bestTimeSec: null,
        active: false
      };
    }
  });
  const [wpElapsedSec, setWpElapsedSec] = useState(0);

  // --- MODUS 3: SCHNELL-DRILLS (Blunder Preventer + Solitaire Chess - Features 4 & 5) ---
  const [drillSubMode, setDrillSubMode] = useState('blunder'); // 'blunder' | 'solitaire'
  const [bpIndex, setBpIndex] = useState(0);
  const [bpAnswered, setBpAnswered] = useState(null); // null | 'A' | 'B'
  const [bpScore, setBpScore] = useState({ right: 0, total: 0 });

  const [selectedSolitaireId, setSelectedSolitaireId] = useState(
    SOLITAIRE_GAMES[0].id
  );
  const [solStep, setSolStep] = useState(0);
  const [solPoints, setSolPoints] = useState(0);
  const [solMaxPoints, setSolMaxPoints] = useState(0);
  const [solAttempts, setSolAttempts] = useState(0);

  // --- MODUS 4: LEHRBUCH ---
  const [selectedChapterId, setSelectedChapterId] = useState(
    CHESS_BOOK_CHAPTERS[0].id
  );
  const [activeBookDiagram, setActiveBookDiagram] = useState(null);
  const [bookMoveIdx, setBookMoveIdx] = useState(0);
  const [readChapters, setReadChapters] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_BOOK_READ) || '[]');
    } catch {
      return [];
    }
  });

  // --- MODUS 5: EIGENE PARTIEN (FEHLER-SCANNER - Feature 1) & PGN-STUDIEN ---
  const [pgnSubTab, setPgnSubTab] = useState('blunders'); // 'blunders' | 'studies'
  const [blunderPuzzles, setBlunderPuzzles] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_BLUNDER_PUZZLES) || '[]');
    } catch {
      return [];
    }
  });
  const [selectedBlunderId, setSelectedBlunderId] = useState(null);
  const [scanPgnInput, setScanPgnInput] = useState('');
  const [scanSide, setScanSide] = useState('white');
  const [scanError, setScanError] = useState('');
  const [gameReview, setGameReview] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_GAME_REVIEW) || 'null');
    } catch {
      return null;
    }
  });
  const [activeReviewPly, setActiveReviewPly] = useState(null);
  const [showOwnGameArrow, setShowOwnGameArrow] = useState(false);
  const [isExploringAnalysis, setIsExploringAnalysis] = useState(false);

  const [customPgnLessons, setCustomPgnLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_CUSTOM_PGN) || '[]');
    } catch {
      return [];
    }
  });
  const [selectedPgnId, setSelectedPgnId] = useState(null);
  const [pgnStep, setPgnStep] = useState(0);
  const [showPgnModal, setShowPgnModal] = useState(false);
  const [pgnInput, setPgnInput] = useState('');
  const [pgnError, setPgnError] = useState('');

  // LocalStorage Persistenz
  useEffect(() => {
    try {
      localStorage.setItem(LS_THEME, boardTheme);
    } catch {}
  }, [boardTheme]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_SPARRING_DONE, JSON.stringify(sparringDone));
    } catch {}
  }, [sparringDone]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_QUIZ_SRS, JSON.stringify(quizSrs));
    } catch {}
  }, [quizSrs]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_WOODPECKER, JSON.stringify(woodpecker));
    } catch {}
  }, [woodpecker]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_BOOK_READ, JSON.stringify(readChapters));
    } catch {}
  }, [readChapters]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_CUSTOM_PGN, JSON.stringify(customPgnLessons));
    } catch {}
  }, [customPgnLessons]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_BLUNDER_PUZZLES, JSON.stringify(blunderPuzzles));
    } catch {}
  }, [blunderPuzzles]);

  useEffect(() => {
    try {
      if (gameReview) {
        localStorage.setItem(LS_GAME_REVIEW, JSON.stringify(gameReview));
      }
    } catch {}
  }, [gameReview]);

  // Woodpecker Timer
  useEffect(() => {
    if (!woodpecker.active || mode !== 'quiz') return;
    const t = setInterval(() => setWpElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [woodpecker.active, mode]);

  // Tastatur-Navigation (Pfeil Links / Rechts) im Analysebrett für die gesamte Partie
  useEffect(() => {
    if (mode !== 'pgn' || pgnSubTab !== 'analysis' || !gameReview?.timeline?.length) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        jumpToReviewPly((activeReviewPly || 0) + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        jumpToReviewPly((activeReviewPly || 0) - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, pgnSubTab, gameReview, activeReviewPly]);

  // Stockfish Initialisierung
  useEffect(() => {
    const sf = new StockfishManager();
    stockfishRef.current = sf;
    return () => {
      if (engineMoveTimerRef.current) clearTimeout(engineMoveTimerRef.current);
      sf.destroy();
    };
  }, []);

  // Aktuelle Objekte
  const currentSparring = useMemo(
    () =>
      SPARRING_ENDGAMES.find((s) => s.id === selectedSparringId) ||
      SPARRING_ENDGAMES[0],
    [selectedSparringId]
  );

  const filteredSparrings = useMemo(() => {
    if (sparringGroup === 'Alle') return SPARRING_ENDGAMES;
    return SPARRING_ENDGAMES.filter((s) => s.group === sparringGroup);
  }, [sparringGroup]);

  const filteredQuizzes = useMemo(() => {
    if (quizFilter === 'Alle') return STRATEGY_QUIZZES;
    if (quizFilter === 'Fällig / Fehler') {
      const due = STRATEGY_QUIZZES.filter((q) => {
        const rec = quizSrs[q.id];
        return !rec || rec.status === 'review';
      });
      return due.length > 0 ? due : STRATEGY_QUIZZES;
    }
    return STRATEGY_QUIZZES.filter((q) => q.category === quizFilter);
  }, [quizFilter, quizSrs]);

  const currentQuiz = useMemo(
    () =>
      STRATEGY_QUIZZES.find((q) => q.id === selectedQuizId) ||
      STRATEGY_QUIZZES[0],
    [selectedQuizId]
  );

  const currentBp = BLUNDER_PREVENTER_DRILLS[bpIndex % BLUNDER_PREVENTER_DRILLS.length];

  const currentSolitaire = useMemo(
    () =>
      SOLITAIRE_GAMES.find((g) => g.id === selectedSolitaireId) ||
      SOLITAIRE_GAMES[0],
    [selectedSolitaireId]
  );

  const currentChapter = useMemo(
    () =>
      CHESS_BOOK_CHAPTERS.find((c) => c.id === selectedChapterId) ||
      CHESS_BOOK_CHAPTERS[0],
    [selectedChapterId]
  );

  const currentBlunderPuzzle = useMemo(
    () =>
      blunderPuzzles.find((b) => b.id === selectedBlunderId) ||
      blunderPuzzles[0] ||
      null,
    [blunderPuzzles, selectedBlunderId]
  );

  const currentPgnLesson = useMemo(
    () =>
      customPgnLessons.find((l) => l.id === selectedPgnId) ||
      customPgnLessons[0] ||
      null,
    [customPgnLessons, selectedPgnId]
  );

  const playMoveSound = (isCapture = false) => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(isCapture ? 210 : 330, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(
        isCapture ? 95 : 145,
        ctx.currentTime + 0.06
      );
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.065);
    } catch {}
  };

  const loadBoardPosition = (targetFen, orientation = 'white') => {
    if (engineMoveTimerRef.current) clearTimeout(engineMoveTimerRef.current);
    const g = new Chess();
    try {
      g.load(targetFen);
    } catch {
      g.reset();
    }
    setGame(g);
    setFen(g.fen());
    setFenHistory([g.fen()]);
    setMoveHistory([]);
    setBoardOrientation(orientation);
    setSelectedSquare(null);
    setLegalTargets([]);
    setPendingPromotion(null);
    setFeedback(null);
    setBlunderAlert(null);
    setIsEngineThinking(false);
    waitingBlunderCheckRef.current = false;
  };

  // Modus- & Aufgaben-Wechsel
  useEffect(() => {
    if (mode === 'sparring' && currentSparring) {
      loadBoardPosition(currentSparring.fen, currentSparring.side);
      setShowSparringHint(false);
      setUserMovesCount(0);
    }
  }, [mode, currentSparring]);

  useEffect(() => {
    if (mode === 'quiz' && currentQuiz) {
      loadBoardPosition(currentQuiz.fen, currentQuiz.side);
      setQuizPhase('plan');
      setChosenOptionId(null);
      setQuizHadMistake(false);
      setShowQuizHint(false);
      setShowPlanHint(false);
    }
  }, [mode, currentQuiz]);

  useEffect(() => {
    if (mode === 'drills') {
      if (drillSubMode === 'blunder' && currentBp) {
        loadBoardPosition(currentBp.fen, currentBp.side);
        setBpAnswered(null);
      } else if (drillSubMode === 'solitaire' && currentSolitaire) {
        loadBoardPosition(currentSolitaire.startFen, currentSolitaire.side);
        setSolStep(0);
        setSolPoints(0);
        setSolMaxPoints(0);
        setSolAttempts(0);
      }
    }
  }, [mode, drillSubMode, currentBp, currentSolitaire]);

  useEffect(() => {
    if (mode === 'book' && currentChapter) {
      const firstDiag = currentChapter.sections.find((s) => s.diagram)?.diagram;
      if (firstDiag) jumpToBookMove(firstDiag, 0);
    }
  }, [mode, currentChapter]);

  useEffect(() => {
    if (mode === 'pgn') {
      if (pgnSubTab === 'blunders' && currentBlunderPuzzle) {
        loadBoardPosition(currentBlunderPuzzle.fen, currentBlunderPuzzle.side);
      } else if (pgnSubTab === 'analysis' && gameReview?.timeline?.length) {
        const idx = activeReviewPly ?? 0;
        const pt = gameReview.timeline[idx] || gameReview.timeline[0];
        setIsExploringAnalysis(false);
        loadBoardPosition(pt.fen, scanSide === 'black' ? 'black' : 'white');
      } else if (pgnSubTab === 'studies' && currentPgnLesson) {
        loadBoardPosition(currentPgnLesson.fen, currentPgnLesson.side || 'white');
        setPgnStep(0);
      }
    }
  }, [mode, pgnSubTab, currentBlunderPuzzle, currentPgnLesson]);

  // Stockfish-Analyse + Blunder-Wächter
  useEffect(() => {
    if (!stockfishRef.current) return;
    stockfishRef.current.analyze(fen, (res) => {
      if (!res) return;
      setEngineEval({ ...res, fen });

      if (res.source && res.source.includes('Stockfish')) {
        lastStockfishFenRef.current = fen;
      }

      if (
        mode === 'sparring' &&
        waitingBlunderCheckRef.current &&
        res.source &&
        res.source.includes('Stockfish')
      ) {
        const userSign = currentSparring.side === 'white' ? 1 : -1;
        const afterUserEval = (res.numericEval || 0) * userSign;
        const beforeUserEval = preMoveEvalRef.current;

        if (beforeUserEval !== null) {
          const drop = beforeUserEval - afterUserEval;
          const threshold = currentSparring.blunderThreshold || 2.0;

          const lostWin =
            currentSparring.goalType === 'win' &&
            beforeUserEval >= 1.8 &&
            afterUserEval <= 0.7;
          const lostDraw =
            currentSparring.goalType === 'draw' &&
            beforeUserEval >= -0.9 &&
            afterUserEval <= -2.0;

          if (drop >= threshold || lostWin || lostDraw) {
            waitingBlunderCheckRef.current = false;
            if (engineMoveTimerRef.current)
              clearTimeout(engineMoveTimerRef.current);
            setIsEngineThinking(false);
            setBlunderAlert({
              before: beforeUserEval.toFixed(1),
              after: afterUserEval.toFixed(1),
              message:
                currentSparring.goalType === 'win'
                  ? 'Blunder-Wächter: Dieser Zug verschenkt deinen Gewinnvorteil! Nimm ihn zurück.'
                  : 'Blunder-Wächter: Dieser Zug verliert deine Remis-Festung! Nimm ihn zurück.'
            });
          }
        }
      }
    });
  }, [fen, mode, currentSparring]);

  // Sparring Game-Over Check (Stockfish-Seite wird jetzt manuell mit Best-Move-Pfeil gezogen!)
  useEffect(() => {
    if (mode !== 'sparring' || !currentSparring) return;
    const g = new Chess(fen);
    if (g.isGameOver()) {
      setIsEngineThinking(false);
      handleSparringGameOver(g);
    }
  }, [fen, mode, currentSparring]);

  const markSparringSolved = (msg) => {
    setSparringDone((prev) =>
      prev.includes(currentSparring.id) ? prev : [...prev, currentSparring.id]
    );
    setFeedback({ type: 'success', text: msg });
  };

  const handleSparringGameOver = (boardObj) => {
    const userTurnChar = currentSparring.side === 'white' ? 'w' : 'b';
    if (boardObj.isCheckmate()) {
      if (boardObj.turn() !== userTurnChar) {
        markSparringSolved('Schachmatt! Stellung souverän gewonnen!');
      } else {
        setFeedback({
          type: 'error',
          text: 'Matt gesetzt. Klicke auf „Zug zurück“ oder „Neu starten“.'
        });
      }
    } else if (boardObj.isDraw() || boardObj.isStalemate()) {
      if (currentSparring.goalType === 'draw') {
        markSparringSolved('Perfekt! Exaktes Remis gerettet!');
      } else {
        setFeedback({
          type: 'warning',
          text: 'Remis / Patt – in dieser Gewinnstellung kannst du mehr herausholen.'
        });
      }
    }
  };

  const handleUndoSparring = () => {
    if (engineMoveTimerRef.current) clearTimeout(engineMoveTimerRef.current);
    setIsEngineThinking(false);
    setBlunderAlert(null);
    waitingBlunderCheckRef.current = false;

    const userTurnChar = currentSparring.side === 'white' ? 'w' : 'b';
    let targetIdx = fenHistory.length - 2;
    while (targetIdx > 0) {
      const testG = new Chess(fenHistory[targetIdx]);
      if (testG.turn() === userTurnChar) break;
      targetIdx--;
    }
    targetIdx = Math.max(0, targetIdx);
    const restoredFen = fenHistory[targetIdx];
    const g = new Chess(restoredFen);
    setGame(g);
    setFen(restoredFen);
    setFenHistory((prev) => prev.slice(0, targetIdx + 1));
    setMoveHistory((prev) => prev.slice(0, targetIdx));
    setSelectedSquare(null);
    setLegalTargets([]);
    setFeedback({ type: 'info', text: 'Zug zurückgenommen – versuche einen besseren Zug!' });
  };

  // --- QUIZ & WOODPECKER ---
  const handleQuizOptionClick = (opt) => {
    if (quizPhase !== 'plan') return;
    setChosenOptionId(opt.id);
    if (opt.correct) {
      setQuizPhase('move');
      setShowPlanHint(false);
      setFeedback({ type: 'success', text: opt.feedback });
    } else {
      setQuizHadMistake(true);
      setQuizStreak(0);
      setQuizSrs((prev) => ({
        ...prev,
        [currentQuiz.id]: { status: 'review', lastSeen: Date.now() }
      }));
      setFeedback({ type: 'error', text: opt.feedback });
    }
  };

  const startWoodpeckerCycle = (nextCycle = false) => {
    setWpElapsedSec(0);
    setWoodpecker((prev) => ({
      cycle: nextCycle ? prev.cycle + 1 : prev.cycle,
      solvedIds: [],
      correctFirstTry: 0,
      bestTimeSec: prev.bestTimeSec,
      active: true
    }));
    setQuizFilter('Alle');
    setSelectedQuizId(STRATEGY_QUIZZES[0].id);
  };

  // --- BUCH ---
  const jumpToBookMove = (diagram, targetIdx) => {
    if (!diagram) return;
    const g = new Chess();
    try {
      g.load(diagram.fen);
    } catch {
      g.reset();
    }
    const hist = [];
    const safeIdx = Math.max(0, Math.min(diagram.moves.length, targetIdx));
    for (let i = 0; i < safeIdx; i++) {
      const m = g.move(diagram.moves[i]);
      if (m) hist.push(m.san);
    }
    setActiveBookDiagram(diagram);
    setBookMoveIdx(safeIdx);
    setGame(g);
    setFen(g.fen());
    setFenHistory([g.fen()]);
    setMoveHistory(hist);
    setBoardOrientation(g.turn() === 'b' && safeIdx === 0 ? 'black' : 'white');
    setSelectedSquare(null);
    setLegalTargets([]);
    setFeedback(null);
  };

  const jumpToReviewPly = (plyIdx) => {
    if (!gameReview?.timeline?.length) return;
    const safeIdx = Math.max(0, Math.min(gameReview.timeline.length - 1, plyIdx));
    const pt = gameReview.timeline[safeIdx];
    setActiveReviewPly(safeIdx);
    setIsExploringAnalysis(false);
    loadBoardPosition(pt.fen, scanSide === 'black' ? 'black' : 'white');
    if (safeIdx > 0) {
      const meta = MOVE_CLASS_META[pt.classification] || MOVE_CLASS_META.good;
      setFeedback({
        type:
          pt.classification === 'blunder' || pt.classification === 'mistake'
            ? 'error'
            : pt.classification === 'brilliant' || pt.classification === 'great'
            ? 'success'
            : 'info',
        text: `Zug ${pt.moveNum} (${pt.san}) • ${meta.symbol} ${meta.label} • Eval ${pt.evalWhite >= 0 ? '+' : ''}${pt.evalWhite}`
      });
    }
  };

  const handleUndoFreeBoard = () => {
    if (fenHistory.length <= 1) return;
    const nextHist = fenHistory.slice(0, -1);
    const prevFen = nextHist[nextHist.length - 1];
    const g = new Chess(prevFen);
    setGame(g);
    setFen(prevFen);
    setFenHistory(nextHist);
    setMoveHistory((prev) => prev.slice(0, -1));
    setSelectedSquare(null);
    setLegalTargets([]);
  };

  // --- EIGENE PARTIE SCANNEN (Feature 1) ---
  const handleScanOwnGame = () => {
    setScanError('');
    try {
      const report = analyzeOwnGame(scanPgnInput, scanSide, 5);
      setGameReview(report);
      setActiveReviewPly(0);
      setIsExploringAnalysis(false);
      setShowOwnGameArrow(false);
      if (report.blunders.length > 0) {
        setBlunderPuzzles((prev) => [...report.blunders, ...prev]);
        setSelectedBlunderId(report.blunders[0].id);
      }
      setScanPgnInput('');
      setFeedback({
        type: 'success',
        text: `Partie ausgewertet! Genauigkeit Weiß ${report.whiteAccuracy}% • Schwarz ${report.blackAccuracy}% • ${report.blunders.length} Patzer-Aufgaben erstellt.`
      });
    } catch (err) {
      setScanError(err.message || 'Fehler beim Scannen der Partie.');
    }
  };

  const handlePgnImport = () => {
    setPgnError('');
    try {
      const imported = parsePgnStudyToLessons(pgnInput, 'custom-pgn');
      setCustomPgnLessons((prev) => [...imported, ...prev]);
      setSelectedPgnId(imported[0].id);
      setPgnInput('');
      setShowPgnModal(false);
      setPgnSubTab('studies');
      setMode('pgn');
    } catch (err) {
      setPgnError(err.message || 'Ungültiger PGN-Text.');
    }
  };

  // --- ZUGAUSFÜHRUNG ---
  const isPromotionMove = (from, to) => {
    const piece = game.get(from);
    if (!piece || piece.type !== 'p') return false;
    return (
      (piece.color === 'w' && to[1] === '8') ||
      (piece.color === 'b' && to[1] === '1')
    );
  };

  const executeMove = (from, to, promotion = 'q') => {
    const temp = new Chess(game.fen());
    const mv = temp.move({ from, to, promotion });
    if (!mv) return false;

    // 0. SELBST ZIEHEN (Frei für Weiß & Schwarz mit Live-Engine-Pfeil!)
    if (freePlayMode) {
      setGame(temp);
      setFen(temp.fen());
      setFenHistory((prev) => [...prev, temp.fen()]);
      setMoveHistory((prev) => [...prev, mv.san]);
      setSelectedSquare(null);
      setLegalTargets([]);
      setBlunderAlert(null);
      playMoveSound(Boolean(mv.captured));
      setFeedback({
        type: 'info',
        text: `Selbst ziehen (${mv.san}) • Am Zug: ${temp.turn() === 'w' ? 'Weiß' : 'Schwarz'} • Der türkise Pfeil zeigt die Stockfish-Empfehlung.`
      });
      return true;
    }

    // 1. SPARRING (Eigene Seite + Stockfish-Seite manuell mit Best-Move-Pfeil ziehen!)
    if (mode === 'sparring') {
      const userTurnChar = currentSparring.side === 'white' ? 'w' : 'b';
      const isUsersTurn = game.turn() === userTurnChar;
      const userSign = currentSparring.side === 'white' ? 1 : -1;

      if (isUsersTurn) {
        const isEngineReadyForThisFen =
          engineEval?.source?.includes('Stockfish') &&
          lastStockfishFenRef.current === fen;
        const playedEngineBest =
          (engineEval?.bestMove?.san && mv.san === engineEval.bestMove.san) ||
          (moveHistory.length === 0 && mv.san === currentSparring.hintMove);

        if (isEngineReadyForThisFen && !playedEngineBest) {
          preMoveEvalRef.current = (engineEval?.numericEval || 0) * userSign;
          waitingBlunderCheckRef.current = true;
        } else {
          preMoveEvalRef.current = null;
          waitingBlunderCheckRef.current = false;
        }
        setBlunderAlert(null);
        setUserMovesCount((c) => c + 1);
        setShowSparringHint(false);
      } else {
        // Stockfish-Seite wird manuell gezogen -> kein Blunder-Wächter!
        preMoveEvalRef.current = null;
        waitingBlunderCheckRef.current = false;
        setBlunderAlert(null);
      }

      setGame(temp);
      setFen(temp.fen());
      setFenHistory((prev) => [...prev, temp.fen()]);
      setMoveHistory((prev) => [...prev, mv.san]);
      setSelectedSquare(null);
      setLegalTargets([]);
      playMoveSound(Boolean(mv.captured));

      if (
        isUsersTurn &&
        currentSparring.goalType === 'win' &&
        mv.promotion &&
        currentSparring.id !== 'sp-saavedra'
      ) {
        markSparringSolved(`Stark! Erfolgreich umgewandelt (${mv.san})!`);
      } else if (
        !isUsersTurn &&
        currentSparring.goalType === 'draw' &&
        userMovesCount >= currentSparring.targetMoves
      ) {
        const evalForUser = (engineEval?.numericEval || 0) * userSign;
        if (evalForUser >= -1.2) {
          markSparringSolved(
            `Stark verteidigt! Du hast ${currentSparring.targetMoves} Züge Remis gehalten.`
          );
        }
      }
      return true;
    }

    // 2. QUIZ + WOODPECKER
    if (mode === 'quiz') {
      if (quizPhase === 'plan') {
        setFeedback({
          type: 'warning',
          text: 'Wähle zuerst rechts den richtigen Plan (A, B oder C)!'
        });
        return false;
      }
      if (quizPhase === 'done') return false;

      if (currentQuiz.acceptedMoves.includes(mv.san)) {
        setGame(temp);
        setFen(temp.fen());
        setMoveHistory((prev) => [...prev, mv.san]);
        setSelectedSquare(null);
        setLegalTargets([]);
          setQuizPhase('done');
        playMoveSound(Boolean(mv.captured));

        if (!quizHadMistake) {
          setQuizStreak((s) => s + 1);
          setQuizSrs((prev) => ({
            ...prev,
            [currentQuiz.id]: { status: 'mastered', lastSeen: Date.now() }
          }));
        }

        // Woodpecker Zyklus updaten
        if (woodpecker.active && !woodpecker.solvedIds.includes(currentQuiz.id)) {
          setWoodpecker((prev) => {
            const nextSolved = [...prev.solvedIds, currentQuiz.id];
            const nextCorrect = prev.correctFirstTry + (quizHadMistake ? 0 : 1);
            const finished = nextSolved.length >= STRATEGY_QUIZZES.length;
            const newBest =
              finished &&
              (prev.bestTimeSec === null || wpElapsedSec < prev.bestTimeSec)
                ? wpElapsedSec
                : prev.bestTimeSec;
            return {
              ...prev,
              solvedIds: nextSolved,
              correctFirstTry: nextCorrect,
              bestTimeSec: newBest,
              active: !finished
            };
          });
        }

        setFeedback({
          type: 'success',
          text: `Perfekt getroffen (${mv.san})! ${currentQuiz.afterMoveNote}`
        });
        return true;
      } else {
        setQuizHadMistake(true);
        setQuizStreak(0);
        setQuizSrs((prev) => ({
          ...prev,
          [currentQuiz.id]: { status: 'review', lastSeen: Date.now() }
        }));
        setFeedback({
          type: 'error',
          text: `${mv.san} passt nicht zum Plan. Versuche es nochmal oder klicke auf „Tipp“!`
        });
        return false;
      }
    }

    // 3. SOLITAIRE CHESS (Guess the Move - Feature 4)
    if (mode === 'drills' && drillSubMode === 'solitaire') {
      const expectedSan = currentSolitaire.moves[solStep];
      if (!expectedSan) return false;

      if (mv.san === expectedSan) {
        const earned = solAttempts === 0 ? 3 : 1;
        setSolPoints((p) => p + earned);
        setSolMaxPoints((m) => m + 3);
        setSolAttempts(0);

        setGame(temp);
        setFen(temp.fen());
        setMoveHistory((prev) => [...prev, mv.san]);
        setSelectedSquare(null);
        setLegalTargets([]);
        playMoveSound(Boolean(mv.captured));

        const nextStep = solStep + 1;
        setSolStep(nextStep);
        const note = currentSolitaire.notes?.[solStep] || '';
        setFeedback({
          type: 'success',
          text: `+${earned} Punkte! Meisterzug ${mv.san} getroffen. ${note}`
        });

        // Automatischer Gegenzug des Meisters
        if (nextStep < currentSolitaire.moves.length) {
          const replySan = currentSolitaire.moves[nextStep];
          setTimeout(() => {
            const rb = new Chess(temp.fen());
            const rm = rb.move(replySan);
            if (rm) {
              setGame(rb);
              setFen(rb.fen());
              setMoveHistory((prev) => [...prev, rm.san]);
              setSolStep(nextStep + 1);
            }
          }, 380);
        }
        return true;
      } else {
        setSolAttempts((a) => a + 1);
        setFeedback({
          type: 'warning',
          text: `Nicht der Meisterzug (${mv.san}). Versuche es nochmal oder klicke auf „Meisterzug zeigen“!`
        });
        return false;
      }
    }

    // 4. EIGENE PARTIE PATZER-AUFGABE (Freies Ausprobieren mehrerer Züge mit Engine!)
    if (mode === 'pgn' && pgnSubTab === 'blunders' && currentBlunderPuzzle) {
      if (moveHistory.length === 0 && mv.san === currentBlunderPuzzle.blunderMove) {
        setFeedback({
          type: 'error',
          text: `Das war genau dein Patzer (${mv.san}?) aus der Partie! Probiere stattdessen bessere Züge aus (z.B. ${currentBlunderPuzzle.bestMove}).`
        });
        return false;
      }
      setGame(temp);
      setFen(temp.fen());
      setFenHistory((prev) => [...prev, temp.fen()]);
      setMoveHistory((prev) => [...prev, mv.san]);
      setSelectedSquare(null);
      setLegalTargets([]);
      playMoveSound(Boolean(mv.captured));
      if (moveHistory.length === 0) {
        setFeedback({
          type: 'success',
          text:
            mv.san === currentBlunderPuzzle.bestMove
              ? `Volltreffer (${mv.san})! Du kannst jetzt frei weiterziehen und die Variante mit Stockfish prüfen.`
              : `Ausprobiert (${mv.san}) – du kannst jetzt frei weiterziehen und die Eval-Bar beobachten!`
        });
      } else {
        setFeedback({
          type: 'info',
          text: `Freie Varianten-Analyse (${mv.san}) – Stockfish bewertet live mit.`
        });
      }
      return true;
    }

    // 4B. EIGENE PARTIE ANALYSEBRETT (Ganze Partie auf dem Brett nachspielen ODER freie Variante testen!)
    if (mode === 'pgn' && pgnSubTab === 'analysis') {
      const nextPly = (activeReviewPly || 0) + 1;
      const nextGameMove =
        !isExploringAnalysis && gameReview?.timeline?.[nextPly]
          ? gameReview.timeline[nextPly]
          : null;

      if (nextGameMove && mv.san === nextGameMove.san) {
        // Exakt der nächste Zug der importierten Partie -> nahtlos weiterschalten!
        jumpToReviewPly(nextPly);
        playMoveSound(Boolean(mv.captured));
        return true;
      }

      // Abweichender Zug -> freie Engine-Variante
      setIsExploringAnalysis(true);
      setGame(temp);
      setFen(temp.fen());
      setFenHistory((prev) => [...prev, temp.fen()]);
      setMoveHistory((prev) => [...prev, mv.san]);
      setSelectedSquare(null);
      setLegalTargets([]);
      playMoveSound(Boolean(mv.captured));
      setFeedback({
        type: 'info',
        text: `Freie Analyse-Variante (${mv.san}). Klicke auf „Zurück zur Partie“ oder einen Zug in der Liste.`
      });
      return true;
    }

    // 5. EIGENE PGN-STUDIE (mit automatischem Gegenzug)
    if (mode === 'pgn' && pgnSubTab === 'studies' && currentPgnLesson) {
      const expected = currentPgnLesson.mainLine[pgnStep];
      if (expected && mv.san === expected) {
        setGame(temp);
        setFen(temp.fen());
        setMoveHistory((prev) => [...prev, mv.san]);
        const nextStep = pgnStep + 1;
        setPgnStep(nextStep);
        setSelectedSquare(null);
        setLegalTargets([]);
        playMoveSound(Boolean(mv.captured));
        if (nextStep >= currentPgnLesson.mainLine.length) {
          setFeedback({
            type: 'success',
            text: `Studie gemeistert! ${currentPgnLesson.mainLineComment}`
          });
        } else {
          setFeedback({ type: 'success', text: `Richtig (${mv.san})!` });
          const userSide = currentPgnLesson.side === 'black' ? 'b' : 'w';
          if (temp.turn() !== userSide) {
            const replySan = currentPgnLesson.mainLine[nextStep];
            setTimeout(() => {
              const rb = new Chess(temp.fen());
              const rm = rb.move(replySan);
              if (rm) {
                setGame(rb);
                setFen(rb.fen());
                setMoveHistory((prev) => [...prev, rm.san]);
                setPgnStep(nextStep + 1);
              }
            }, 340);
          }
        }
        return true;
      }
    }

    // Freie Analyse
    setGame(temp);
    setFen(temp.fen());
    setMoveHistory((prev) => [...prev, mv.san]);
    setSelectedSquare(null);
    setLegalTargets([]);
    playMoveSound(Boolean(mv.captured));
    return true;
  };

  const attemptMove = (from, to) => {
    const legals = game.moves({ square: from, verbose: true });
    if (!legals.some((m) => m.to === to)) return false;
    if (isPromotionMove(from, to)) {
      setPendingPromotion({ from, to });
      return false;
    }
    return executeMove(from, to, 'q');
  };

  const handleSquareClick = ({ square }) => {

    if (selectedSquare) {
      if (selectedSquare === square) {
        setSelectedSquare(null);
        setLegalTargets([]);
        return;
      }
      if (
        attemptMove(selectedSquare, square) ||
        isPromotionMove(selectedSquare, square)
      ) {
        return;
      }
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

  // Pfeile
  const boardArrows = useMemo(() => {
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

    if (freePlayMode) {
      // Im „Selbst ziehen“-Modus immer live den besten Engine-Zug als türkisen Pfeil anzeigen!
      if (
        engineEval?.fen === fen &&
        engineEval?.bestMove?.from &&
        engineEval?.bestMove?.to
      ) {
        arrows.push({
          startSquare: engineEval.bestMove.from,
          endSquare: engineEval.bestMove.to,
          color: '#06b6d4'
        });
      }
      return arrows;
    }

    if (mode === 'drills') {
      // Keine Lösungs-/Spoiler-Pfeile im Drills & Solitaire Reiter!
      return arrows;
    }

    if (mode === 'sparring' && currentSparring) {
      const userTurnChar = currentSparring.side === 'white' ? 'w' : 'b';
      const isStockfishTurn = game.turn() !== userTurnChar;

      if (isStockfishTurn) {
        // Stockfish-Seite am Zug: Best-Move-Pfeil (Orange) immer anzeigen!
        if (
          engineEval?.fen === fen &&
          engineEval?.bestMove?.from &&
          engineEval?.bestMove?.to
        ) {
          arrows.push({
            startSquare: engineEval.bestMove.from,
            endSquare: engineEval.bestMove.to,
            color: '#f97316'
          });
        }
      } else if (showSparringHint) {
        // Eigene Seite am Zug + Tipp aktiv: Türkiser Pfeil
        if (
          engineEval?.fen === fen &&
          engineEval?.bestMove?.from &&
          engineEval?.bestMove?.to
        ) {
          arrows.push({
            startSquare: engineEval.bestMove.from,
            endSquare: engineEval.bestMove.to,
            color: '#06b6d4'
          });
        } else if (moveHistory.length === 0 && currentSparring.hintMove) {
          const a = sanToArrow(currentSparring.hintMove, '#06b6d4');
          if (a) arrows.push(a);
        }
      }
    } else if (mode === 'quiz' && showQuizHint && quizPhase === 'move') {
      const a = sanToArrow(currentQuiz.bestMove, '#22c55e');
      if (a) arrows.push(a);
    } else if (mode === 'pgn' && showOwnGameArrow) {
      if (engineEval?.bestMove?.from && engineEval?.bestMove?.to) {
        arrows.push({
          startSquare: engineEval.bestMove.from,
          endSquare: engineEval.bestMove.to,
          color: '#06b6d4'
        });
      } else if (
        pgnSubTab === 'blunders' &&
        moveHistory.length === 0 &&
        currentBlunderPuzzle?.bestMove
      ) {
        const a = sanToArrow(currentBlunderPuzzle.bestMove, '#06b6d4');
        if (a) arrows.push(a);
      }
    } else if (
      mode === 'book' &&
      activeBookDiagram &&
      bookMoveIdx < activeBookDiagram.moves.length
    ) {
      const a = sanToArrow(activeBookDiagram.moves[bookMoveIdx], '#818cf8');
      if (a) arrows.push(a);
    }
    return arrows;
  }, [
    freePlayMode,
    fen,
    mode,
    showSparringHint,
    moveHistory.length,
    currentSparring,
    showQuizHint,
    quizPhase,
    currentQuiz,
    drillSubMode,
    currentBp,
    activeBookDiagram,
    bookMoveIdx,
    game,
    engineEval,
    showOwnGameArrow,
    pgnSubTab,
    currentBlunderPuzzle
  ]);

  const customSquareStyles = useMemo(() => {
    const styles = {};
    // Plan-Quiz & Woodpecker Tipp: Alle 3 Optionen farbig auf dem Brett markieren!
    if (mode === 'quiz' && quizPhase === 'plan' && showPlanHint && currentQuiz) {
      const optColors = {
        a: 'rgba(59, 130, 246, 0.58)',  // Blau
        b: 'rgba(249, 115, 22, 0.58)',  // Orange
        c: 'rgba(168, 85, 247, 0.58)'   // Lila
      };
      currentQuiz.options.forEach((opt) => {
        const col = optColors[opt.id] || 'rgba(59, 130, 246, 0.5)';
        (opt.squares || []).forEach((sq) => {
          styles[sq] = {
            backgroundColor: col,
            boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.45)'
          };
        });
      });
    }
    // Eigene Partien Analysebrett: Zugfelder in Chess.com-Klassifizierungsfarbe markieren!
    if (
      mode === 'pgn' &&
      pgnSubTab === 'analysis' &&
      !isExploringAnalysis &&
      gameReview?.timeline &&
      activeReviewPly > 0
    ) {
      const pt = gameReview.timeline[activeReviewPly];
      if (pt?.from && pt?.to) {
        const meta = MOVE_CLASS_META[pt.classification] || MOVE_CLASS_META.good;
        styles[pt.from] = { backgroundColor: meta.bg };
        styles[pt.to] = {
          backgroundColor: meta.bg,
          boxShadow: `inset 0 0 0 3px ${meta.color}`
        };
      }
    }
    if (selectedSquare) {
      styles[selectedSquare] = { backgroundColor: 'rgba(250, 204, 21, 0.48)' };
    }
    legalTargets.forEach(({ square, isCapture }) => {
      styles[square] = isCapture
        ? {
            background:
              'radial-gradient(circle, rgba(220,38,38,0.72) 56%, transparent 60%)'
          }
        : {
            background:
              'radial-gradient(circle, rgba(22,163,74,0.68) 24%, transparent 28%)'
          };
    });
    return styles;
  }, [mode, pgnSubTab, isExploringAnalysis, gameReview, activeReviewPly, quizPhase, showPlanHint, currentQuiz, selectedSquare, legalTargets]);

  const whiteBarPercent = useMemo(() => {
    const val = Number(engineEval?.numericEval || 0);
    const clamped = Math.max(-8, Math.min(8, val));
    return Math.round(((clamped + 8) / 16) * 100);
  }, [engineEval]);

  const themeObj = BOARD_THEMES[boardTheme] || BOARD_THEMES.walnut;
  const formatTime = (sec) =>
    `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

  const perfElo = useMemo(() => {
    if (solMaxPoints === 0) return '—';
    const pct = solPoints / solMaxPoints;
    return Math.round(1300 + pct * 950);
  }, [solPoints, solMaxPoints]);

  return (
    <div className="min-h-screen salon-bg text-stone-100 flex flex-col">
      {/* HEADER (Holz-Salon-Optik) */}
      <header className="sticky top-0 z-30 border-b border-amber-900/25 bg-[#110e0b]/90 backdrop-blur-md px-4 py-3 shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-base sm:text-lg tracking-tight text-amber-50">
                SchachStrategie v3 • Pro Salon
              </h1>
              <p className="text-xs text-stone-400">
                1500 → 2000+ Elo • Sparring, Woodpecker, Eigene Partien & Solitaire
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setMode('sparring')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                mode === 'sparring'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-stone-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
              }`}
            >
              <Swords className="w-3.5 h-3.5" />
              Sparring ({sparringDone.length}/{SPARRING_ENDGAMES.length})
            </button>
            <button
              onClick={() => setMode('quiz')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                mode === 'quiz'
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'bg-stone-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
              Plan-Quiz & Woodpecker
            </button>
            <button
              onClick={() => setMode('drills')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                mode === 'drills'
                  ? 'bg-rose-600 text-white shadow'
                  : 'bg-stone-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              Drills & Solitaire
            </button>
            <button
              onClick={() => setMode('book')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                mode === 'book'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'bg-stone-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Lehrbuch
            </button>
            <button
              onClick={() => setMode('pgn')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                mode === 'pgn'
                  ? 'bg-cyan-600 text-white shadow'
                  : 'bg-stone-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              Eigene Partien ({blunderPuzzles.length})
            </button>

            {/* Holzbrett-Theme Umschalter */}
            <button
              onClick={() =>
                setBoardTheme((t) =>
                  t === 'walnut' ? 'oak' : t === 'oak' ? 'slate' : 'walnut'
                )
              }
              title={`Brett-Design: ${themeObj.name}`}
              className="p-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-amber-300"
            >
              <Palette className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* HAUPTBEREICH */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LINKE SPALTE: HOLZ-SCHACHBRETT & ENGINE */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {/* Status- & Bewertungsleiste */}
          <div className="salon-card rounded-2xl p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-stone-800 font-mono text-amber-300 font-bold">
                  {engineEval?.evalText || '+0.0'}
                </span>
                <span className="text-stone-400">
                  ({engineEval?.source || 'Offline'})
                </span>
              </div>
              <div className="flex items-center gap-2">
                {isEngineThinking && (
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold animate-pulse">
                    Gegner denkt…
                  </span>
                )}
                <button
                  onClick={() => {
                    setFreePlayMode((f) => {
                      const next = !f;
                      setFeedback(
                        next
                          ? {
                              type: 'info',
                              text: 'Selbst ziehen aktiv: Ziehe frei für Weiß & Schwarz – der türkise Pfeil zeigt immer den besten Engine-Zug.'
                            }
                          : null
                      );
                      return next;
                    });
                  }}
                  className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 transition border ${
                    freePlayMode
                      ? 'bg-cyan-500 text-stone-950 border-cyan-300 shadow-[0_0_16px_rgba(6,182,212,0.35)]'
                      : 'bg-stone-800/90 text-stone-200 border-stone-700 hover:bg-stone-700 hover:border-cyan-500/40'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  {freePlayMode ? 'Selbst ziehen: AN' : 'Selbst ziehen'}
                </button>
              </div>
            </div>
            <div className="w-full h-2.5 rounded-full bg-stone-800/90 overflow-hidden flex relative border border-stone-700/60">
              <div
                className="bg-gradient-to-r from-[#f6efe2] to-[#e7d6b8] transition-all duration-300"
                style={{ width: `${whiteBarPercent}%` }}
              />
              <div className="flex-1 bg-stone-800" />
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-amber-500/70 -translate-x-1/2" />
            </div>
          </div>

          {/* LIVE-BLUNDER-WÄCHTER */}
          {blunderAlert && (
            <div className="p-3.5 rounded-xl bg-rose-950/85 border-2 border-rose-500 text-rose-100 text-xs space-y-2 shadow-lg">
              <div className="flex items-center justify-between gap-2">
                <span className="font-extrabold text-rose-300 flex items-center gap-1.5 text-sm">
                  <ShieldAlert className="w-4 h-4" />
                  Live-Blunder-Wächter ausgelöst!
                </span>
                <span className="font-mono text-[11px] bg-rose-900/80 px-2 py-0.5 rounded">
                  Eval: {blunderAlert.before} → {blunderAlert.after}
                </span>
              </div>
              <p>{blunderAlert.message}</p>
              <button
                onClick={handleUndoSparring}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold flex items-center gap-1.5"
              >
                <Undo2 className="w-3.5 h-3.5" />
                Zug sofort zurücknehmen
              </button>
            </div>
          )}

          {/* Edles Holz-Salon Schachbrett */}
          <div
            className={`w-full max-w-[552px] mx-auto wood-board-outer ${themeObj.frameClass}`}
          >
            <div className="wood-board-inner">
            <Chessboard
              options={{
                position: fen,
                boardOrientation,
                arrows: boardArrows,
                squareStyles: customSquareStyles,
                lightSquareStyle: { backgroundColor: themeObj.light },
                darkSquareStyle: { backgroundColor: themeObj.dark },
                onSquareClick: handleSquareClick,
                onPieceDrop: handlePieceDrop,
                animationDurationInMs: 180
              }}
            />
            </div>
          </div>

          {/* Zugliste */}
          {moveHistory.length > 0 && (
            <div className="bg-stone-900/80 border border-stone-800 rounded-xl px-3 py-2 text-xs font-mono text-stone-300 overflow-x-auto whitespace-nowrap">
              <span className="text-stone-500 mr-2">Züge:</span>
              {moveHistory.map((m, idx) => (
                <span key={idx} className="mr-1.5">
                  {idx % 2 === 0 && (
                    <span className="text-stone-500 mr-0.5">
                      {Math.floor(idx / 2) + 1}.
                    </span>
                  )}
                  <span className="text-amber-50">{m}</span>
                </span>
              ))}
            </div>
          )}

          {/* Steuerungsbuttons */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => {
                if (mode === 'sparring') {
                  loadBoardPosition(currentSparring.fen, currentSparring.side);
                  setUserMovesCount(0);
                } else if (mode === 'quiz') {
                  loadBoardPosition(currentQuiz.fen, currentQuiz.side);
                  setQuizPhase('plan');
                  setChosenOptionId(null);
                  setShowQuizHint(false);
      setShowPlanHint(false);
                } else if (mode === 'drills' && drillSubMode === 'solitaire') {
                  loadBoardPosition(currentSolitaire.startFen, currentSolitaire.side);
                  setSolStep(0);
                  setSolPoints(0);
                  setSolMaxPoints(0);
                  setSolAttempts(0);
                } else if (mode === 'pgn' && pgnSubTab === 'blunders' && currentBlunderPuzzle) {
                  loadBoardPosition(currentBlunderPuzzle.fen, currentBlunderPuzzle.side);
                } else if (mode === 'pgn' && pgnSubTab === 'studies' && currentPgnLesson) {
                  loadBoardPosition(currentPgnLesson.fen, currentPgnLesson.side || 'white');
                  setPgnStep(0);
                } else if (mode === 'book' && activeBookDiagram) {
                  jumpToBookMove(activeBookDiagram, 0);
                }
              }}
              className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-medium flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              Neu starten
            </button>

            {freePlayMode && fenHistory.length > 1 && (
              <button
                onClick={handleUndoFreeBoard}
                className="px-3 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-500/40 text-xs font-bold flex items-center gap-1.5"
              >
                <Undo2 className="w-4 h-4" />
                Zug zurück
              </button>
            )}

            {mode === 'sparring' && fenHistory.length > 1 && (
              <button
                onClick={handleUndoSparring}
                className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-medium flex items-center gap-1.5"
              >
                <Undo2 className="w-4 h-4" />
                Zug zurück
              </button>
            )}

            {mode === 'pgn' &&
              (pgnSubTab === 'blunders' || pgnSubTab === 'analysis') &&
              fenHistory.length > 1 && (
                <button
                  onClick={handleUndoFreeBoard}
                  className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-medium flex items-center gap-1.5"
                >
                  <Undo2 className="w-4 h-4" />
                  Zug zurück
                </button>
              )}

            {mode === 'pgn' &&
              (pgnSubTab === 'blunders' || pgnSubTab === 'analysis') && (
                <button
                  onClick={() => setShowOwnGameArrow((s) => !s)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                    showOwnGameArrow
                      ? 'bg-cyan-500 text-stone-950 border-cyan-400 shadow'
                      : 'bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border-cyan-500/40'
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                  {showOwnGameArrow ? 'Tipp-Pfeil: AN' : 'Tipp (Engine-Pfeil)'}
                </button>
              )}

            <button
              onClick={() =>
                setBoardOrientation((o) => (o === 'white' ? 'black' : 'white'))
              }
              className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-medium flex items-center gap-1.5"
            >
              <FlipVertical className="w-4 h-4" />
              Drehen
            </button>

            {mode === 'sparring' && (
              <button
                onClick={() => setShowSparringHint((s) => !s)}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                  showSparringHint
                    ? 'bg-cyan-500 text-stone-950 border-cyan-400 shadow'
                    : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border-cyan-500/40'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                {showSparringHint ? 'Engine-Tipp: AN' : 'Tipp (Bester Engine-Zug)'}
              </button>
            )}
          </div>

          {/* Feedback */}
          {feedback && (
            <div
              className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                feedback.type === 'success'
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                  : feedback.type === 'error'
                  ? 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                  : 'bg-sky-950/60 border-sky-500/40 text-sky-200'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}
        </div>

        {/* RECHTE SPALTE */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {/* =========================================================
              MODUS 1: SPARRING (Endspiele + Mittelspiel-Verwertung + Stärke)
              ========================================================= */}
          {mode === 'sparring' && (
            <div className="salon-card rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-emerald-400 flex items-center gap-2">
                    <Swords className="w-5 h-5" />
                    Sparring & Vorteilsverwertung
                  </h2>
                  <p className="text-xs text-stone-400">
                    Spiele frei gegen den Computer – mit Live-Blunder-Wächter.
                  </p>
                </div>

                {/* Gegner-Stärke (Feature 6) */}
                <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-xl border border-stone-800 text-[11px]">
                  {[
                    { id: 'club', label: 'Club 1600' },
                    { id: 'turnier', label: 'Turnier 1900' },
                    { id: 'max', label: 'Stockfish Max' }
                  ].map((lvl) => (
                    <button
                      key={lvl.id}
                      onClick={() => setSparringDifficulty(lvl.id)}
                      className={`px-2 py-1 rounded-lg font-bold transition ${
                        sparringDifficulty === lvl.id
                          ? 'bg-amber-500 text-stone-950'
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  'Alle',
                  'Pflicht-Gewinne',
                  'Praxis-Verwertung',
                  'Mittelspiel-Verwertung',
                  'Remis-Rettung'
                ].map((grp) => (
                  <button
                    key={grp}
                    onClick={() => setSparringGroup(grp)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      sparringGroup === grp
                        ? 'bg-emerald-600 text-white'
                        : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                    }`}
                  >
                    {grp}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                {filteredSparrings.map((sp) => {
                  const isSel = sp.id === currentSparring.id;
                  const isDone = sparringDone.includes(sp.id);
                  return (
                    <button
                      key={sp.id}
                      onClick={() => setSelectedSparringId(sp.id)}
                      className={`p-2.5 rounded-xl border text-left text-xs transition flex items-start justify-between gap-2 ${
                        isSel
                          ? 'bg-emerald-950/50 border-emerald-500 text-white'
                          : 'bg-stone-950/70 border-stone-800 text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      <div>
                        <div className="font-semibold line-clamp-2">
                          {sp.title}
                        </div>
                        <div className="text-[11px] text-stone-400 mt-0.5">
                          {sp.goalType === 'win' ? '🏆 Gewinn' : '🛡️ Remis'} •{' '}
                          {sp.difficulty}
                        </div>
                      </div>
                      {isDone && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3 text-xs leading-relaxed">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 rounded font-bold border ${
                      currentSparring.goalType === 'win'
                        ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                        : 'bg-sky-500/15 text-sky-300 border-sky-500/40'
                    }`}
                  >
                    {currentSparring.goalText}
                  </span>
                  <span className="text-stone-400">
                    Züge: <strong>{userMovesCount}</strong>
                  </span>
                </div>
                {game.turn() !== (currentSparring.side === 'white' ? 'w' : 'b') && !game.isGameOver() && (
                  <div className="p-3 rounded-xl bg-orange-950/50 border border-orange-500/60 text-orange-100 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-orange-300">
                        Stockfish-Seite am Zug (ziehe den orangenen Pfeil!):
                      </div>
                      <div className="text-[11px] text-orange-200/80">
                        Ziehe selbst für den Gegner – der Pfeil zeigt Stockfishs besten Zug.
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-lg bg-orange-500 text-stone-950 font-mono font-extrabold text-sm">
                      {engineEval?.fen === fen && engineEval?.bestMove?.san
                        ? engineEval.bestMove.san
                        : '…'}
                    </span>
                  </div>
                )}

                {showSparringHint && game.turn() === (currentSparring.side === 'white' ? 'w' : 'b') && (
                  <div className="p-3 rounded-xl bg-cyan-950/50 border border-cyan-500/50 text-cyan-100 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-cyan-300">
                        Bester Engine-Zug (türkiser Pfeil):
                      </div>
                      <div className="text-[11px] text-cyan-200/80">
                        {engineEval?.source || 'Stockfish'} • Eval: {engineEval?.evalText || '+0.0'}
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-lg bg-cyan-500 text-stone-950 font-mono font-extrabold text-sm">
                      {engineEval?.fen === fen && engineEval?.bestMove?.san
                        ? engineEval.bestMove.san
                        : moveHistory.length === 0
                        ? currentSparring.hintMove
                        : '…'}
                    </span>
                  </div>
                )}

                <div className="p-3 rounded-xl bg-indigo-950/35 border border-indigo-500/35 text-stone-200">
                  <div className="font-bold text-indigo-300 mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Technik-Konzept
                  </div>
                  <p>{currentSparring.concept}</p>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================
              MODUS 2: PLAN-QUIZ + WOODPECKER-ZYKLUS (Feature 2)
              ========================================================= */}
          {mode === 'quiz' && (
            <div className="salon-card rounded-2xl p-5 space-y-4">
              {/* Woodpecker Zyklus-Leiste */}
              <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/35 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <Timer className="w-4 h-4 text-amber-400" />
                  <div>
                    <div className="font-bold text-amber-300">
                      Woodpecker-Zyklus #{woodpecker.cycle} (
                      {woodpecker.solvedIds.length}/{STRATEGY_QUIZZES.length})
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
                    startWoodpeckerCycle(
                      woodpecker.solvedIds.length >= STRATEGY_QUIZZES.length
                    )
                  }
                  className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold"
                >
                  {woodpecker.active
                    ? 'Zyklus neu starten'
                    : woodpecker.solvedIds.length >= STRATEGY_QUIZZES.length
                    ? `Zyklus #${woodpecker.cycle + 1} starten →`
                    : 'Woodpecker starten'}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Alle',
                    'Fällig / Fehler',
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
                <span className="text-xs font-bold text-amber-300 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" /> {quizStreak}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-36 overflow-y-auto pr-1">
                {filteredQuizzes.map((q) => {
                  const isSel = q.id === currentQuiz.id;
                  const srs = quizSrs[q.id]?.status;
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
                        {q.title}
                      </span>
                      {srs === 'mastered' && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      )}
                      {srs === 'review' && (
                        <Target className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-bold">
                    {quizPhase === 'plan'
                      ? 'Schritt 1/2: Plan wählen'
                      : quizPhase === 'move'
                      ? 'Schritt 2/2: Schlüsselzug spielen!'
                      : 'Gemeistert!'}
                  </span>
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
                      <strong>
                        {currentQuiz.side === 'white' ? 'Weiß' : 'Schwarz'}
                      </strong>
                    </span>
                  </div>
                </div>
                <p className="text-sm font-bold text-white">
                  {currentQuiz.question}
                </p>
                <div className="space-y-2">
                  {currentQuiz.options.map((opt) => {
                    const isPicked = chosenOptionId === opt.id;
                    let cls =
                      'bg-stone-900 border-stone-700 hover:border-amber-400 text-stone-200';
                    if (isPicked && opt.correct)
                      cls =
                        'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                    else if (isPicked && !opt.correct)
                      cls = 'bg-rose-950/60 border-rose-500 text-rose-200';
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleQuizOptionClick(opt)}
                        disabled={quizPhase !== 'plan'}
                        className={`w-full text-left p-3 rounded-xl border transition ${cls}`}
                      >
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
                  <div className="flex justify-end">
                    <button
                      onClick={() => {
                        const idx = filteredQuizzes.findIndex(
                          (q) => q.id === currentQuiz.id
                        );
                        const next =
                          filteredQuizzes[(idx + 1) % filteredQuizzes.length];
                        if (next) setSelectedQuizId(next.id);
                      }}
                      className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold"
                    >
                      Nächste Aufgabe →
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =========================================================
              MODUS 3: SCHNELL-DRILLS (Blunder Preventer + Solitaire Chess)
              ========================================================= */}
          {mode === 'drills' && (
            <div className="salon-card rounded-2xl p-5 space-y-4">
              <div className="flex gap-2 border-b border-stone-800 pb-3">
                <button
                  onClick={() => setDrillSubMode('blunder')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
                    drillSubMode === 'blunder'
                      ? 'bg-rose-600 text-white'
                      : 'bg-stone-800 text-stone-300'
                  }`}
                >
                  ⚡ Blunder Preventer (A vs. B)
                </button>
                <button
                  onClick={() => setDrillSubMode('solitaire')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
                    drillSubMode === 'solitaire'
                      ? 'bg-amber-500 text-stone-950'
                      : 'bg-stone-800 text-stone-300'
                  }`}
                >
                  ♟️ Solitaire Chess (Guess the Move)
                </button>
              </div>

              {drillSubMode === 'blunder' ? (
                <div className="space-y-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-rose-300">
                      Aufgabe {(bpIndex % BLUNDER_PREVENTER_DRILLS.length) + 1}{' '}
                      / {BLUNDER_PREVENTER_DRILLS.length} • {currentBp.rating}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-stone-800 text-emerald-300 font-bold">
                      Treffer: {bpScore.right}/{bpScore.total}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
                    <h3 className="text-sm font-bold text-white">
                      {currentBp.title}
                    </h3>
                    <p className="text-stone-300">
                      Vergleiche die beiden Züge <strong>Option A</strong> und{' '}
                      <strong>Option B</strong> im Kopf (Pfeile sind hier bewusst
                      deaktiviert). Einer ist stark, der andere ein schwerer
                      Patzer! Welcher Zug ist sicher?
                    </p>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      {['A', 'B'].map((optKey) => {
                        const opt =
                          optKey === 'A'
                            ? currentBp.optionA
                            : currentBp.optionB;
                        const isSafe = currentBp.safeOption === optKey;
                        let cls =
                          optKey === 'A'
                            ? 'bg-blue-950/40 border-blue-500/60 hover:bg-blue-900/50 text-blue-200'
                            : 'bg-orange-950/40 border-orange-500/60 hover:bg-orange-900/50 text-orange-200';
                        if (bpAnswered) {
                          cls = isSafe
                            ? 'bg-emerald-950/70 border-emerald-500 text-emerald-200'
                            : 'bg-rose-950/70 border-rose-500 text-rose-200';
                        }
                        return (
                          <button
                            key={optKey}
                            disabled={Boolean(bpAnswered)}
                            onClick={() => {
                              setBpAnswered(optKey);
                              setBpScore((s) => ({
                                right: s.right + (isSafe ? 1 : 0),
                                total: s.total + 1
                              }));
                            }}
                            className={`p-3.5 rounded-xl border-2 font-extrabold text-sm transition ${cls}`}
                          >
                            Option {optKey}: {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    {bpAnswered && (
                      <div className="p-3 rounded-xl bg-stone-900 border border-stone-700 space-y-2">
                        <div
                          className={`font-bold ${
                            bpAnswered === currentBp.safeOption
                              ? 'text-emerald-400'
                              : 'text-rose-400'
                          }`}
                        >
                          {bpAnswered === currentBp.safeOption
                            ? 'Stark! Patzer vermieden!'
                            : 'Achtung – das war der Patzer!'}
                        </div>
                        <p className="text-stone-200 leading-relaxed">
                          {currentBp.explanation}
                        </p>
                        <button
                          onClick={() => setBpIndex((i) => i + 1)}
                          className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold"
                        >
                          Nächster Blitz-Drill →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-amber-300 font-bold">
                      Punkte: {solPoints} / {solMaxPoints}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-300 font-extrabold">
                      Performance-Elo: {perfElo}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {SOLITAIRE_GAMES.map((sg) => (
                      <button
                        key={sg.id}
                        onClick={() => setSelectedSolitaireId(sg.id)}
                        className={`p-2.5 rounded-xl border text-left transition ${
                          sg.id === currentSolitaire.id
                            ? 'bg-amber-950/40 border-amber-500 text-white'
                            : 'bg-stone-950 border-stone-800 text-stone-300'
                        }`}
                      >
                        <div className="font-bold">{sg.title}</div>
                        <div className="text-[11px] text-stone-400">
                          {sg.subtitle}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-2.5">
                    <p className="text-stone-200">
                      Finde den nächsten Zug des Großmeisters direkt auf dem
                      Brett! 1. Versuch = <strong>3 Punkte</strong>, weiterer
                      Versuch = <strong>1 Punkt</strong>.
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-stone-400">
                        Zug {solStep} / {currentSolitaire.moves.length}
                      </span>
                      {solStep < currentSolitaire.moves.length && (
                        <button
                          onClick={() => {
                            const expected = currentSolitaire.moves[solStep];
                            setSolMaxPoints((m) => m + 3);
                            setSolAttempts(0);
                            const g = new Chess(game.fen());
                            const mv = g.move(expected);
                            if (mv) {
                              setGame(g);
                              setFen(g.fen());
                              setMoveHistory((p) => [...p, mv.san]);
                              const nextStep = solStep + 1;
                              setSolStep(nextStep);
                              setFeedback({
                                type: 'info',
                                text: `Meisterzug war ${mv.san}.`
                              });
                              if (nextStep < currentSolitaire.moves.length) {
                                const replySan = currentSolitaire.moves[nextStep];
                                setTimeout(() => {
                                  const rb = new Chess(g.fen());
                                  const rm = rb.move(replySan);
                                  if (rm) {
                                    setGame(rb);
                                    setFen(rb.fen());
                                    setMoveHistory((p) => [...p, rm.san]);
                                    setSolStep(nextStep + 1);
                                  }
                                }, 380);
                              }
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold"
                        >
                          Meisterzug zeigen
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================
              MODUS 4: LEHRBUCH (8 Kapitel)
              ========================================================= */}
          {mode === 'book' && (
            <div className="salon-card rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
                <h2 className="text-base font-bold text-indigo-300 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Interaktives Lehrbuch
                </h2>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-300 text-xs font-bold">
                  {readChapters.length}/{CHESS_BOOK_CHAPTERS.length} gelesen
                </span>
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {CHESS_BOOK_CHAPTERS.map((ch) => (
                  <button
                    key={ch.id}
                    onClick={() => setSelectedChapterId(ch.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 ${
                      ch.id === currentChapter.id
                        ? 'bg-indigo-600 border-indigo-400 text-white'
                        : 'bg-stone-950 border-stone-800 text-stone-300'
                    }`}
                  >
                    <span>Kap. {ch.number}</span>
                    {readChapters.includes(ch.id) && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                  </button>
                ))}
              </div>

              <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1 text-xs leading-relaxed">
                <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-1.5">
                  <div className="text-indigo-300 font-semibold">
                    Kapitel {currentChapter.number} • {currentChapter.authors}
                  </div>
                  <h3 className="text-base font-extrabold text-white">
                    {currentChapter.title}
                  </h3>
                  <p className="text-stone-200">{currentChapter.intro}</p>
                </div>

                {currentChapter.sections.map((sec, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 space-y-2.5"
                  >
                    <h4 className="text-sm font-bold text-amber-300">
                      {sec.heading}
                    </h4>
                    <p className="text-stone-200">{sec.body}</p>
                    {sec.keyTakeaway && (
                      <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200">
                        <strong>Merksatz:</strong> {sec.keyTakeaway}
                      </div>
                    )}
                    {sec.diagram && (
                      <div className="p-3 rounded-xl bg-indigo-950/30 border border-indigo-500/40 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-indigo-300">
                            {sec.diagram.title}
                          </span>
                          <button
                            onClick={() => jumpToBookMove(sec.diagram, 0)}
                            className="px-2 py-1 rounded bg-indigo-600 text-white text-[11px] font-bold flex items-center gap-1"
                          >
                            <Play className="w-3 h-3" />
                            Laden
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {sec.diagram.moves.map((mv, mIdx) => (
                            <button
                              key={mIdx}
                              onClick={() =>
                                jumpToBookMove(sec.diagram, mIdx + 1)
                              }
                              className={`px-2 py-1 rounded font-mono text-xs ${
                                activeBookDiagram?.title ===
                                  sec.diagram.title &&
                                bookMoveIdx === mIdx + 1
                                  ? 'bg-indigo-500 text-white font-bold'
                                  : 'bg-stone-900 text-indigo-200 border border-stone-700'
                              }`}
                            >
                              {mIdx % 2 === 0
                                ? `${Math.floor(mIdx / 2) + 1}. `
                                : ''}
                              {mv}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                <div className="flex justify-end">
                  <button
                    onClick={() =>
                      setReadChapters((prev) =>
                        prev.includes(currentChapter.id)
                          ? prev.filter((id) => id !== currentChapter.id)
                          : [...prev, currentChapter.id]
                      )
                    }
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                      readChapters.includes(currentChapter.id)
                        ? 'bg-emerald-600 text-white'
                        : 'bg-stone-800 text-stone-200'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {readChapters.includes(currentChapter.id)
                      ? 'Abgeschlossen'
                      : 'Als gelesen markieren'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================
              MODUS 5: EIGENE PARTIEN (FEHLER-SCANNER) & PGN-STUDIEN
              ========================================================= */}
          {mode === 'pgn' && (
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
                  🔍 Fehler-Trainer ({blunderPuzzles.length})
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
                  <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-2.5">
                    <div className="font-bold text-cyan-300">
                      Eigene chess.com / Lichess Partie automatisch auf Patzer scannen:
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-stone-400">Deine Farbe:</span>
                      <button
                        onClick={() => setScanSide('white')}
                        className={`px-2.5 py-1 rounded-lg font-bold ${
                          scanSide === 'white'
                            ? 'bg-stone-100 text-stone-950'
                            : 'bg-stone-800 text-stone-300'
                        }`}
                      >
                        Weiß
                      </button>
                      <button
                        onClick={() => setScanSide('black')}
                        className={`px-2.5 py-1 rounded-lg font-bold ${
                          scanSide === 'black'
                            ? 'bg-stone-600 text-white'
                            : 'bg-stone-800 text-stone-300'
                        }`}
                      >
                        Schwarz
                      </button>
                    </div>
                    <textarea
                      rows={4}
                      value={scanPgnInput}
                      onChange={(e) => setScanPgnInput(e.target.value)}
                      placeholder="Kopiere hier deine komplette PGN-Partie von chess.com oder Lichess hinein..."
                      className="w-full rounded-xl bg-stone-900 border border-stone-700 p-2.5 font-mono text-xs text-stone-100"
                    />
                    {scanError && (
                      <div className="p-2 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-200">
                        {scanError}
                      </div>
                    )}
                    <button
                      onClick={handleScanOwnGame}
                      className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center gap-1.5"
                    >
                      <Search className="w-3.5 h-3.5" />
                      Patzer automatisch finden & trainieren
                    </button>
                  </div>

                  {/* CHESS.COM-STYLE GAME REVIEW (Accuracy + Eval-Graph + Klassifizierung) */}
                  {gameReview && (
                    <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3.5">
                      {/* Header + Accuracy % */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-bold text-white text-sm">
                          {gameReview.whiteName} vs. {gameReview.blackName}{' '}
                          <span className="text-stone-400 font-normal text-xs">
                            ({gameReview.result})
                          </span>
                        </div>
                        <span className="text-[11px] text-cyan-300 font-semibold">
                          Chess.com-Style Game Review
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-2.5 rounded-xl bg-stone-900 border border-stone-700 flex items-center justify-between">
                          <span className="text-stone-300 font-semibold">
                            ⬜ {gameReview.whiteName}
                          </span>
                          <span className="px-2 py-0.5 rounded-lg bg-stone-100 text-stone-950 font-extrabold text-sm">
                            {gameReview.whiteAccuracy}%
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-stone-900 border border-stone-700 flex items-center justify-between">
                          <span className="text-stone-300 font-semibold">
                            ⬛ {gameReview.blackName}
                          </span>
                          <span className="px-2 py-0.5 rounded-lg bg-stone-700 text-white font-extrabold text-sm">
                            {gameReview.blackAccuracy}%
                          </span>
                        </div>
                      </div>

                      {/* Interaktiver SVG Eval-Graph */}
                      {gameReview.timeline?.length > 1 && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px] text-stone-400">
                            <span>Bewertungsverlauf (klickbar pro Zug)</span>
                            <span>
                              {activeReviewPly !== null &&
                              gameReview.timeline[activeReviewPly]
                                ? `Zug ${gameReview.timeline[activeReviewPly].moveNum}: ${gameReview.timeline[activeReviewPly].san} (${gameReview.timeline[activeReviewPly].evalWhite >= 0 ? '+' : ''}${gameReview.timeline[activeReviewPly].evalWhite})`
                                : 'Klicke auf einen Punkt im Graphen'}
                            </span>
                          </div>
                          <div className="w-full h-28 bg-[#1e1b18] rounded-xl border border-stone-800 overflow-hidden relative">
                            <svg
                              viewBox="0 0 300 100"
                              preserveAspectRatio="none"
                              className="w-full h-full"
                            >
                              {/* 0.0 Mittellinie */}
                              <line
                                x1="0"
                                y1="50"
                                x2="300"
                                y2="50"
                                stroke="#57534e"
                                strokeDasharray="3,3"
                                strokeWidth="0.8"
                              />
                              {/* Weiß-Vorteil Fläche */}
                              <polygon
                                fill="rgba(245, 240, 230, 0.85)"
                                points={
                                  `0,100 ` +
                                  gameReview.timeline
                                    .map((pt, idx) => {
                                      const x =
                                        (idx /
                                          Math.max(
                                            1,
                                            gameReview.timeline.length - 1
                                          )) *
                                        300;
                                      const y =
                                        50 - (pt.evalWhite / 8) * 46;
                                      return `${x.toFixed(1)},${y.toFixed(1)}`;
                                    })
                                    .join(' ') +
                                  ` 300,100`
                                }
                              />
                              {/* Kurvenlinie */}
                              <polyline
                                fill="none"
                                stroke="#f59e0b"
                                strokeWidth="1.6"
                                points={gameReview.timeline
                                  .map((pt, idx) => {
                                    const x =
                                      (idx /
                                        Math.max(
                                          1,
                                          gameReview.timeline.length - 1
                                        )) *
                                      300;
                                    const y = 50 - (pt.evalWhite / 8) * 46;
                                    return `${x.toFixed(1)},${y.toFixed(1)}`;
                                  })
                                  .join(' ')}
                              />
                              {/* Klickbare Punkte (Fehler/Patzer farbig!) */}
                              {gameReview.timeline.map((pt, idx) => {
                                const x =
                                  (idx /
                                    Math.max(
                                      1,
                                      gameReview.timeline.length - 1
                                    )) *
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
                                    r={isAct ? 4.2 : isBad ? 3.2 : 1.8}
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
                                      setActiveReviewPly(idx);
                                      loadBoardPosition(
                                        pt.fen,
                                        scanSide === 'black' ? 'black' : 'white'
                                      );
                                      setFeedback({
                                        type:
                                          pt.classification === 'blunder'
                                            ? 'error'
                                            : 'info',
                                        text: `Zug ${pt.moveNum} (${pt.san}): Eval ${pt.evalWhite >= 0 ? '+' : ''}${pt.evalWhite}`
                                      });
                                    }}
                                  />
                                );
                              })}
                            </svg>
                          </div>
                        </div>
                      )}

                      {/* Zug-Klassifizierungen wie bei Chess.com (inkl. Brillant !! & Großartig !) */}
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-center text-[11px]">
                        {[
                          { key: 'brilliant', label: '!! Brillant', color: 'text-teal-300' },
                          { key: 'great', label: '! Großartig', color: 'text-sky-300' },
                          { key: 'best', label: '★ Stark', color: 'text-emerald-400' },
                          { key: 'inaccuracy', label: '?! Fragwürdig', color: 'text-yellow-300' },
                          { key: 'mistake', label: '? Fehler', color: 'text-orange-400' },
                          { key: 'blunder', label: '?? Patzer', color: 'text-rose-400' }
                        ].map((c) => (
                          <div
                            key={c.key}
                            className="p-1.5 rounded-lg bg-stone-900 border border-stone-800"
                          >
                            <div className={`font-bold ${c.color}`}>
                              {c.label}
                            </div>
                            <div className="text-stone-200 font-mono mt-0.5">
                              {gameReview.counts?.w?.[c.key] || 0} /{' '}
                              {gameReview.counts?.b?.[c.key] || 0}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {blunderPuzzles.length > 0 && (
                    <div className="space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-44 overflow-y-auto">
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
                              className="text-left flex-1"
                            >
                              <div className="font-semibold line-clamp-2">
                                {bp.title}
                              </div>
                            </button>
                            <button
                              onClick={() =>
                                setBlunderPuzzles((prev) =>
                                  prev.filter((x) => x.id !== bp.id)
                                )
                              }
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
                      <p>Scanne zuerst unter „Fehler-Trainer“ eine eigene Partie (PGN), um sie hier komplett durchzuverfolgen.</p>
                      <button
                        onClick={() => setPgnSubTab('blunders')}
                        className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white font-bold"
                      >
                        Zur Partie-Eingabe
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Aktueller Zug + Klassifizierungs-Badge */}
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
                              return (
                                <span
                                  className={`px-2.5 py-0.5 rounded-lg border font-extrabold ${meta.badgeClass}`}
                                >
                                  {meta.symbol} {meta.label} ({pt.san})
                                </span>
                              );
                            })()}
                        </div>

                        {/* Navigationsleiste: Anfang, Zurück, Vor, Ende */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => jumpToReviewPly(0)}
                              className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200"
                              title="Anfang"
                            >
                              <ChevronsLeft className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() =>
                                jumpToReviewPly((activeReviewPly || 0) - 1)
                              }
                              className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200"
                              title="Zurück"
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
                              title="Nächster Zug"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() =>
                                jumpToReviewPly(gameReview.timeline.length - 1)
                              }
                              className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200"
                              title="Ende"
                            >
                              <ChevronsRight className="w-4 h-4" />
                            </button>
                          </div>

                          {isExploringAnalysis && (
                            <button
                              onClick={() =>
                                jumpToReviewPly(activeReviewPly || 0)
                              }
                              className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold"
                            >
                              Zurück zur Partie
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Vollständige anklickbare Zugliste der gesamten Partie */}
                      <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
                        <div className="flex items-center justify-between text-[11px] text-stone-400">
                          <span>
                            Komplette Partie ({gameReview.timeline.length - 1} Halbzüge) • Pfeiltasten ← / → oder direkt auf dem Brett ziehen
                          </span>
                        </div>
                        <div className="max-h-72 overflow-y-auto">
                        <div className="flex flex-wrap gap-1.5">
                          {gameReview.timeline.slice(1).map((pt) => {
                            const meta =
                              MOVE_CLASS_META[pt.classification] ||
                              MOVE_CLASS_META.good;
                            const isAct =
                              activeReviewPly === pt.ply &&
                              !isExploringAnalysis;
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
                                  <span className="opacity-60">
                                    {pt.moveNum}.
                                  </span>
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
                            onClick={() =>
                              setCustomPgnLessons((p) =>
                                p.filter((x) => x.id !== l.id)
                              )
                            }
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
          )}
        </div>
      </main>

      {/* UNTERVERWANDLUNGS-MODAL */}
      {pendingPromotion && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-700 rounded-2xl p-5 max-w-xs w-full space-y-4 text-center shadow-2xl">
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
                  onClick={() => {
                    const { from, to } = pendingPromotion;
                    setPendingPromotion(null);
                    executeMove(from, to, opt.key);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-stone-800 hover:bg-emerald-600 text-stone-100 text-xs font-bold"
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setPendingPromotion(null)}
              className="text-xs text-stone-400"
            >
              Abbrechen
            </button>
          </div>
        </div>
      )}

      {/* PGN-STUDIEN MODAL */}
      {showPgnModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-700 rounded-2xl max-w-xl w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-amber-300">
                Lichess-Studie / PGN importieren
              </h3>
              <button
                onClick={() => setShowPgnModal(false)}
                className="text-stone-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-stone-300">PGN-Text einfügen oder .pgn-Datei laden:</span>
              <label className="text-amber-400 hover:underline cursor-pointer font-semibold">
                .pgn Datei wählen
                <input
                  type="file"
                  accept=".pgn,.txt"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const r = new FileReader();
                    r.onload = (ev) => setPgnInput(String(ev.target?.result || ''));
                    r.readAsText(f);
                  }}
                  className="hidden"
                />
              </label>
            </div>
            <textarea
              rows={7}
              value={pgnInput}
              onChange={(e) => setPgnInput(e.target.value)}
              placeholder='[Event "Studie"]&#10;[FEN "..."]&#10;1. Rc4 Ra1 *'
              className="w-full rounded-xl bg-stone-950 border border-stone-700 p-3 text-xs font-mono text-stone-100"
            />
            {pgnError && (
              <div className="p-2 rounded-lg bg-rose-950/60 text-xs text-rose-200">
                {pgnError}
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowPgnModal(false)}
                className="px-4 py-2 rounded-xl bg-stone-800 text-xs text-stone-300"
              >
                Abbrechen
              </button>
              <button
                onClick={handlePgnImport}
                className="px-4 py-2 rounded-xl bg-amber-500 text-stone-950 text-xs font-bold"
              >
                Importieren
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
