import React, { useState, useEffect, useMemo, useRef, lazy, Suspense } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import {
  Crown,
  Swords,
  Brain,
  Zap,
  BookOpen,
  Search,
  RotateCcw,
  Undo2,
  FlipVertical,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ShieldAlert,
  Eye,
  Palette,
  Compass,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Play,
  Pause,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  X,
  User
} from 'lucide-react';
import { SPARRING_ENDGAMES } from './data/sparringEndgames';
import { STRATEGY_QUIZZES } from './data/strategyQuizzes';
import { CHESS_BOOK_CHAPTERS } from './data/chessBookTheory';
import { PAWN_STRUCTURES } from './data/pawnStructureAtlas';
import { REPERTOIRE_BOOK_GUIDE } from './data/repertoireBookGuide';
import { EVAL_ESTIMATOR_DRILLS } from './data/evalEstimatorDrills';
import { PAWN_BLITZ_DRILLS } from './data/pawnBlitzDrills';
import { CHESS_GLOSSARY } from './data/chessGlossary';
import { loadArchiveFromIdb, saveArchiveToIdb } from './utils/archiveIndexedDb';
import { fetchLichessDailyPuzzle } from './utils/lichessDailyPuzzle';
import { VISUALIZATION_DRILLS } from './data/visualizationDrills';
import BoardEditorModal from './components/BoardEditorModal';
import { readActivityLog, recordTrainingAction } from './utils/trainingHistory';
import { saveOpeningGapToCustomDrill } from './utils/deepReviewHelpers';
import {
  BLUNDER_PREVENTER_DRILLS,
  SOLITAIRE_GAMES
} from './data/drillsAndSolitaire';
import { StockfishManager, runFallbackEngine } from './engine/offlineEngine';
import { parsePgnStudyToLessons } from './utils/pgnImporter';
import {
  analyzeOwnGame,
  analyzeOwnGameDeep,
  enrichLegacyGameReview,
  MOVE_CLASS_META
} from './utils/gameBlunderScanner';
import { analyzePositionPrinciples } from './utils/positionPrinciples';
import { querySyzygyTablebase, countPiecesInFen } from './utils/syzygyTablebase';
import { playChessSound } from './openings/utils/audioAndFen';
import {
  fetchChessComGames,
  fetchLichessGames
} from './utils/gameFetcher';

import DashboardPanel from './components/DashboardPanel';
import SparringPanel from './components/SparringPanel';
import QuizPanel from './components/QuizPanel';
import DrillsPanel from './components/DrillsPanel';
import OwnGamesPanel from './components/OwnGamesPanel';
import BookPanel from './components/BookPanel';
import {
  BOARD_THEME_STORAGE_KEY,
  LEGACY_OPENINGS_THEME_KEY,
  BOARD_THEME_LIST,
  getBoardTheme
} from './utils/boardThemes';
import {
  downloadBackupFile,
  importBackupText,
  getOpeningProgressSummary,
  saveOpeningLineAsCustomPack
} from './utils/backupStorage';

const OpeningsWorkspace = lazy(() => import('./openings/OpeningsWorkspace'));

const LS_SPARRING_DONE = 'schach_v4_sparring_done';
const LS_QUIZ_SRS = 'schach_v4_quiz_srs';
const LS_WOODPECKER = 'schach_v4_woodpecker';
const LS_BOOK_READ = 'schach_v4_book_read';
const LS_CUSTOM_PGN = 'schach_v4_custom_pgn';
const LS_BLUNDER_PUZZLES = 'schach_v4_blunder_puzzles';
const LS_GAME_REVIEW = 'schach_v4_game_review';
const LS_GAME_ARCHIVE = 'schach_v4_game_archive';
const LS_BOOK_NOTES = 'schach_v4_book_notes';
const LS_BOOK_BOOKMARKS = 'schach_v4_book_bookmarks';
const LS_USERNAMES = 'schach_v4_usernames';
const LS_GOAL_PLAN = 'schach_v4_goal_plan';
const LS_SPARRING_MEDALS = 'schach_v4_sparring_medals';
const LS_WOODPECKER_HISTORY = 'schach_v4_woodpecker_history';
const LS_SOLITAIRE_BEST = 'schach_v4_solitaire_best';
const LS_SURVIVAL_BEST = 'schach_v4_survival_best';
const LS_COORD_BEST = 'schach_v4_coord_best';
const LS_THEME = BOARD_THEME_STORAGE_KEY;

// Automatische Migration älterer schach_v3_*-Schlüssel falls schach_v4_* noch leer ist
const readMigratedJson = (v4Key, fallback) => {
  try {
    const raw4 = localStorage.getItem(v4Key);
    if (raw4 !== null) return JSON.parse(raw4);
    const v3Key = v4Key.replace('schach_v4_', 'schach_v3_');
    const raw3 = localStorage.getItem(v3Key);
    if (raw3 !== null) {
      localStorage.setItem(v4Key, raw3);
      return JSON.parse(raw3);
    }
  } catch {}
  return fallback;
};

// Leitner / SM-2 Intervalle in Tagen: Box 1 -> 1d, Box 2 -> 3d, Box 3 -> 7d, Box 4 -> 21d
const SRS_INTERVAL_DAYS = [0, 1, 3, 7, 21];
const EMPTY_ARROWS = [];
const THEORY_ARROW_COLORS = [
  'rgba(34, 197, 94, 0.90)',
  'rgba(59, 130, 246, 0.90)',
  'rgba(249, 115, 22, 0.90)',
  'rgba(168, 85, 247, 0.90)'
];

export default function App() {
  // 7 Modi: 'dashboard' | 'openings' | 'sparring' | 'quiz' | 'drills' | 'pgn' | 'book'
  const [mode, setMode] = useState('dashboard');
  const isOpeningsMode = mode === 'openings';

  const [boardTheme, setBoardTheme] = useState(() => {
    try {
      return (
        localStorage.getItem(LS_THEME) ||
        localStorage.getItem(LEGACY_OPENINGS_THEME_KEY) ||
        'walnut'
      );
    } catch {
      return 'walnut';
    }
  });
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef(null);

  // Offline / PWA State
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine === false : false
  );
  const [swReady, setSwReady] = useState(false);
  const [installPromptEvent, setInstallPromptEvent] = useState(null);

  // Backup & Eröffnungs-Zusammenfassung für Dashboard
  const [backupStatus, setBackupStatus] = useState(null);
  const [openingStats, setOpeningStats] = useState(() => getOpeningProgressSummary());

  // --- BRETT-STATE ---
  const [game, setGame] = useState(() => new Chess());
  const [fen, setFen] = useState(() => new Chess().fen());
  const [fenHistory, setFenHistory] = useState([]);
  const [moveHistory, setMoveHistory] = useState([]);
  const [boardOrientation, setBoardOrientation] = useState('white');
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalTargets, setLegalTargets] = useState([]);
  const [pendingPromotion, setPendingPromotion] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [freePlayMode, setFreePlayMode] = useState(false);

  // --- STOCKFISH + MULTI-PV (TOP 3) ---
  const [engineEval, setEngineEval] = useState({
    evalText: '+0.0',
    numericEval: 0,
    bestMove: null,
    topLines: [],
    source: 'Offline'
  });
  const stockfishRef = useRef(null);
  const audioCtxRef = useRef(null);

  // --- SPARRING STATE ---
  const [sparringGroup, setSparringGroup] = useState('Alle');
  const [sparringAutoOpponent, setSparringAutoOpponent] = useState(false);
  const [sparringDifficulty, setSparringDifficulty] = useState('turnier');
  const [selectedSparringId, setSelectedSparringId] = useState(
    SPARRING_ENDGAMES[0].id
  );
  const [customSparring, setCustomSparring] = useState(null);
  const [openingsLaunchRequest, setOpeningsLaunchRequest] = useState(null);
  const [sparringDone, setSparringDone] = useState(() => readMigratedJson(LS_SPARRING_DONE, []));
  const [isEngineThinking, setIsEngineThinking] = useState(false);
  const [blunderAlert, setBlunderAlert] = useState(null);
  const [sparringHintLevel, setSparringHintLevel] = useState(0); // 0=aus, 1=Figur, 2=voller Pfeil
  const [syzygyResult, setSyzygyResult] = useState(null);
  const [fenCopied, setFenCopied] = useState(false);
  const [activeKeyMoment, setActiveKeyMoment] = useState(null);
  const [keyMomentResult, setKeyMomentResult] = useState(null);
  const boardTouchStartRef = useRef(null);
  const [userMovesCount, setUserMovesCount] = useState(0);
  const [smartWinStreak, setSmartWinStreak] = useState(0);
  const preMoveEvalRef = useRef(null);
  const lastStockfishFenRef = useRef(null);
  const waitingBlunderCheckRef = useRef(false);
  const engineMoveTimerRef = useRef(null);

  // --- QUIZ + SRS + WOODPECKER STATE ---
  const [eloFilter, setEloFilter] = useState('Alle');
  const [quizFilter, setQuizFilter] = useState('Alle');
  const [selectedQuizId, setSelectedQuizId] = useState(STRATEGY_QUIZZES[0].id);
  const [quizPhase, setQuizPhase] = useState('plan');
  const [chosenOptionId, setChosenOptionId] = useState(null);
  const [quizHadMistake, setQuizHadMistake] = useState(false);
  const [showQuizHint, setShowQuizHint] = useState(false);
  const [showPlanHint, setShowPlanHint] = useState(false);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizSrs, setQuizSrs] = useState(() => readMigratedJson(LS_QUIZ_SRS, {}));
  const [woodpecker, setWoodpecker] = useState(() =>
    readMigratedJson(LS_WOODPECKER, {
      cycle: 1,
      solvedIds: [],
      correctFirstTry: 0,
      bestTimeSec: null,
      active: false
    })
  );
  const [wpElapsedSec, setWpElapsedSec] = useState(0);

  // --- DRILLS & SOLITAIRE STATE ---
  const [drillSubMode, setDrillSubMode] = useState('blunder');
  const [bpIndex, setBpIndex] = useState(0);
  const [bpAnswered, setBpAnswered] = useState(null);
  const [bpScore, setBpScore] = useState({ right: 0, total: 0 });

  // --- v8 ULTIMATE STATES ---
  const [activityLog, setActivityLog] = useState(() => readActivityLog());
  const logTraining = (weight = 1) => setActivityLog(recordTrainingAction(weight));

  const [bookNotes, setBookNotes] = useState(() => readMigratedJson(LS_BOOK_NOTES, {}));
  const [bookBookmarks, setBookBookmarks] = useState(() => readMigratedJson(LS_BOOK_BOOKMARKS, []));
  const [savedUsernames, setSavedUsernames] = useState(() => readMigratedJson(LS_USERNAMES, { chesscom: '', lichess: '' }));
  const batchCancelRef = useRef(false);
  const [boardEditorOpen, setBoardEditorOpen] = useState(false);

  const [sparringClockPreset, setSparringClockPreset] = useState('off');
  const [clockWhiteSec, setClockWhiteSec] = useState(180);
  const [clockBlackSec, setClockBlackSec] = useState(180);
  const [sparringExam, setSparringExam] = useState(null);

  const [quizSubMode, setQuizSubMode] = useState('plan');
  const [candidateMode, setCandidateMode] = useState(false);
  const [candidateSquares, setCandidateSquares] = useState([]);
  const [vizIndex, setVizIndex] = useState(0);
  const [vizAnswered, setVizAnswered] = useState(null);

  const [survivalMode, setSurvivalMode] = useState(false);
  const [survivalLives, setSurvivalLives] = useState(3);
  const [survivalStreak, setSurvivalStreak] = useState(0);
  const [survivalBest, setSurvivalBest] = useState(() => {
    try { return Number(localStorage.getItem(LS_SURVIVAL_BEST) || 0) || 0; } catch { return 0; }
  });
  const [survivalOver, setSurvivalOver] = useState(false);
  const [customSolitaireGames, setCustomSolitaireGames] = useState([]);

  const [coordActive, setCoordActive] = useState(false);
  const [coordTimeLeft, setCoordTimeLeft] = useState(60);
  const [coordTarget, setCoordTarget] = useState('e4');
  const [coordScore, setCoordScore] = useState(0);
  const [coordBest, setCoordBest] = useState(() => {
    try { return Number(localStorage.getItem(LS_COORD_BEST) || 0) || 0; } catch { return 0; }
  });
  const [coordFeedback, setCoordFeedback] = useState(null);

  const [batchScanProgress, setBatchScanProgress] = useState(null);

  // --- v10 DEEP REVIEW STATES ---
  const [opponentThreat, setOpponentThreat] = useState(null);
  const [isCheckingThreat, setIsCheckingThreat] = useState(false);
  const [isPlayingLine, setIsPlayingLine] = useState(false);
  const [gapSaveNotice, setGapSaveNotice] = useState('');
  const [coachTourIndex, setCoachTourIndex] = useState(null);
  const linePlayTimerRef = useRef([]);

  // --- v11 MASTER STATES ---
  const [goalPlan, setGoalPlan] = useState(() =>
    readMigratedJson(LS_GOAL_PLAN, { title: '1900 Elo / Nächstes Turnier', targetDate: '', checkedDays: [] })
  );
  const [sparringMedals, setSparringMedals] = useState(() =>
    readMigratedJson(LS_SPARRING_MEDALS, { goldExam: false })
  );
  const [sparringPrecision, setSparringPrecision] = useState(null);
  const [sparringBlunderCount, setSparringBlunderCount] = useState(0);

  // Quiz: Stellungs-Schätzer, Woodpecker-Historie, Lichess-Tagespuzzle
  const [evalIndex, setEvalIndex] = useState(0);
  const [evalAnswered, setEvalAnswered] = useState(null);
  const [woodpeckerHistory, setWoodpeckerHistory] = useState(() =>
    readMigratedJson(LS_WOODPECKER_HISTORY, [])
  );
  const [lichessPuzzle, setLichessPuzzle] = useState(null);
  const [lichessLoading, setLichessLoading] = useState(false);
  const [lichessErr, setLichessErr] = useState('');

  // Drills: Own-Games Blunder Source, Solitaire Best-Elo, Taktik-Scanner (60s), Bauern-Blitz (10s)
  const [bpSource, setBpSource] = useState('standard'); // 'standard' | 'own'
  const [solitaireBestMap, setSolitaireBestMap] = useState(() =>
    readMigratedJson(LS_SOLITAIRE_BEST, {})
  );
  const [tacticScanActive, setTacticScanActive] = useState(false);
  const [tacticScanTimeLeft, setTacticScanTimeLeft] = useState(60);
  const [tacticScanTarget, setTacticScanTarget] = useState(null); // { prompt, targets: string[], fen }
  const [tacticScanScore, setTacticScanScore] = useState(0);
  const [tacticScanFeedback, setTacticScanFeedback] = useState(null);

  const [pawnBlitzIndex, setPawnBlitzIndex] = useState(0);
  const [pawnBlitzAnswered, setPawnBlitzAnswered] = useState(null);
  const [pawnBlitzTimeLeft, setPawnBlitzTimeLeft] = useState(10);
  const [pawnBlitzScore, setPawnBlitzScore] = useState({ right: 0, total: 0 });

  // Buch: Mitspielen-Modus
  const [bookPlayAlongMode, setBookPlayAlongMode] = useState(false);
  const [bpTimerOn, setBpTimerOn] = useState(false);
  const [bpTimeLeft, setBpTimeLeft] = useState(15);

  const [selectedSolitaireId, setSelectedSolitaireId] = useState(
    SOLITAIRE_GAMES[0].id
  );
  const [solStep, setSolStep] = useState(0);
  const [solPoints, setSolPoints] = useState(0);
  const [solMaxPoints, setSolMaxPoints] = useState(0);
  const [solAttempts, setSolAttempts] = useState(0);

  // --- BOOK STATE ---
  const [selectedChapterId, setSelectedChapterId] = useState(
    CHESS_BOOK_CHAPTERS[0].id
  );
  const [activeBookDiagram, setActiveBookDiagram] = useState(null);
  const [bookMoveIdx, setBookMoveIdx] = useState(0);
  const [bookAutoPlay, setBookAutoPlay] = useState(false);
  const [bookCompactBoard, setBookCompactBoard] = useState(true);
  const [readChapters, setReadChapters] = useState(() => readMigratedJson(LS_BOOK_READ, []));

  // --- EIGENE PARTIEN + USERNAME IMPORT + ARCHIV + PGN ---
  const [pgnSubTab, setPgnSubTab] = useState('blunders');
  const [fetchPlatform, setFetchPlatform] = useState('chesscom');
  const [fetchUsername, setFetchUsername] = useState(() => {
    const u = readMigratedJson(LS_USERNAMES, { chesscom: '', lichess: '' });
    return u.chesscom || '';
  });
  const [fetchedGames, setFetchedGames] = useState([]);
  const [isFetchingGames, setIsFetchingGames] = useState(false);
  const [fetchError, setFetchError] = useState('');

  const [scanPgnInput, setScanPgnInput] = useState('');
  const [scanSide, setScanSide] = useState('white');
  const [scanError, setScanError] = useState('');
  const [deepScanProgress, setDeepScanProgress] = useState(null);
  const deepScanCancelRef = useRef(false);
  const opponentWaitStartRef = useRef({ fen: '', time: 0 });

  const [gameReview, setGameReview] = useState(() =>
    readMigratedJson(LS_GAME_REVIEW, null)
  );
  const [gameArchive, setGameArchive] = useState(() =>
    readMigratedJson(LS_GAME_ARCHIVE, [])
  );
  const [activeReviewPly, setActiveReviewPly] = useState(0);
  const [showOwnGameArrow, setShowOwnGameArrow] = useState(false);
  const [showBookArrows, setShowBookArrows] = useState(true);
  const [isExploringAnalysis, setIsExploringAnalysis] = useState(false);

  const [blunderPuzzles, setBlunderPuzzles] = useState(() => readMigratedJson(LS_BLUNDER_PUZZLES, []));
  const [selectedBlunderId, setSelectedBlunderId] = useState(null);

  const [customPgnLessons, setCustomPgnLessons] = useState(() => readMigratedJson(LS_CUSTOM_PGN, []));
  const [selectedPgnId, setSelectedPgnId] = useState(null);
  const [pgnStep, setPgnStep] = useState(0);
  const [showPgnModal, setShowPgnModal] = useState(false);
  const [pgnInput, setPgnInput] = useState('');
  const [pgnError, setPgnError] = useState('');

  // LocalStorage Sync
  useEffect(() => {
    try {
      localStorage.setItem(LS_THEME, boardTheme);
      localStorage.setItem(LEGACY_OPENINGS_THEME_KEY, boardTheme);
    } catch {}
  }, [boardTheme]);
  useEffect(() => { try { localStorage.setItem(LS_SPARRING_DONE, JSON.stringify(sparringDone)); } catch {} }, [sparringDone]);
  useEffect(() => { try { localStorage.setItem(LS_QUIZ_SRS, JSON.stringify(quizSrs)); } catch {} }, [quizSrs]);
  useEffect(() => { try { localStorage.setItem(LS_WOODPECKER, JSON.stringify(woodpecker)); } catch {} }, [woodpecker]);
  useEffect(() => { try { localStorage.setItem(LS_BOOK_READ, JSON.stringify(readChapters)); } catch {} }, [readChapters]);
  useEffect(() => {
    const t = setTimeout(() => {
      try { localStorage.setItem(LS_BOOK_NOTES, JSON.stringify(bookNotes)); } catch {}
    }, 350);
    return () => clearTimeout(t);
  }, [bookNotes]);

  useEffect(() => {
    try { localStorage.setItem(LS_BOOK_BOOKMARKS, JSON.stringify(bookBookmarks)); } catch {}
  }, [bookBookmarks]);

  // IndexedDB Langzeit-Archiv (500+ Partien) laden
  useEffect(() => {
    let mounted = true;
    loadArchiveFromIdb(gameArchive).then((items) => {
      if (mounted && Array.isArray(items) && items.length > gameArchive.length) {
        setGameArchive(items);
      }
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => { try { localStorage.setItem(LS_GOAL_PLAN, JSON.stringify(goalPlan)); } catch {} }, [goalPlan]);
  useEffect(() => { try { localStorage.setItem(LS_SPARRING_MEDALS, JSON.stringify(sparringMedals)); } catch {} }, [sparringMedals]);
  useEffect(() => { try { localStorage.setItem(LS_WOODPECKER_HISTORY, JSON.stringify(woodpeckerHistory)); } catch {} }, [woodpeckerHistory]);
  useEffect(() => { try { localStorage.setItem(LS_SOLITAIRE_BEST, JSON.stringify(solitaireBestMap)); } catch {} }, [solitaireBestMap]);

  // Stellungs-Schätzer Stellung laden
  useEffect(() => {
    if (mode === 'quiz' && quizSubMode === 'eval') {
      const d = EVAL_ESTIMATOR_DRILLS[evalIndex % EVAL_ESTIMATOR_DRILLS.length];
      if (d) {
        setEvalAnswered(null);
        loadBoardPosition(d.fen, d.fen.split(' ')[1] === 'b' ? 'black' : 'white');
      }
    }
  }, [mode, quizSubMode, evalIndex]);

  // Bauern-Blitz (10s) Stellung laden + Ticker
  useEffect(() => {
    if (mode === 'drills' && drillSubMode === 'pawn_blitz') {
      const d = PAWN_BLITZ_DRILLS[pawnBlitzIndex % PAWN_BLITZ_DRILLS.length];
      if (d) {
        setPawnBlitzAnswered(null);
        setPawnBlitzTimeLeft(10);
        loadBoardPosition(d.fen, d.fen.split(' ')[1] === 'b' ? 'black' : 'white');
      }
    }
  }, [mode, drillSubMode, pawnBlitzIndex]);

  useEffect(() => {
    if (mode !== 'drills' || drillSubMode !== 'pawn_blitz' || pawnBlitzAnswered) return undefined;
    const id = setInterval(() => {
      setPawnBlitzTimeLeft((t) => {
        if (t <= 1) {
          setPawnBlitzAnswered('timeout');
          setPawnBlitzScore((s) => ({ right: s.right, total: s.total + 1 }));
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [mode, drillSubMode, pawnBlitzAnswered]);

  // Taktik-Scanner (60s) Ticker
  useEffect(() => {
    if (!tacticScanActive || mode !== 'drills' || drillSubMode !== 'tactic_scan') return undefined;
    const id = setInterval(() => {
      setTacticScanTimeLeft((t) => {
        if (t <= 1) { setTacticScanActive(false); logTraining(2); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [tacticScanActive, mode, drillSubMode]);

  // Sparring Blunder-Zähler bei Stellungswechsel zurücksetzen
  useEffect(() => {
    setSparringBlunderCount(0);
  }, [selectedSparringId, customSparring]);

  useEffect(() => {
    setFetchUsername(savedUsernames[fetchPlatform] || '');
  }, [fetchPlatform]);

  useEffect(() => {
    const baseSec = sparringClockPreset === '5+0' ? 300 : sparringClockPreset === '1+1' ? 60 : 180;
    setClockWhiteSec(baseSec);
    setClockBlackSec(baseSec);
  }, [sparringClockPreset, selectedSparringId, customSparring]);

  useEffect(() => {
    if (mode !== 'sparring' || sparringClockPreset === 'off' || freePlayMode || blunderAlert || game.isGameOver()) {
      return undefined;
    }
    const turnChar = game.turn();
    const id = setInterval(() => {
      if (turnChar === 'w') {
        setClockWhiteSec((s) => {
          if (s <= 1) { setFeedback({ type: 'error', text: 'Zeit abgelaufen für Weiß!' }); return 0; }
          return s - 1;
        });
      } else {
        setClockBlackSec((s) => {
          if (s <= 1) { setFeedback({ type: 'error', text: 'Zeit abgelaufen für Schwarz!' }); return 0; }
          return s - 1;
        });
      }
    }, 1000);
    return () => clearInterval(id);
  }, [mode, sparringClockPreset, freePlayMode, blunderAlert, game]);

  useEffect(() => {
    if (!coordActive || mode !== 'drills' || drillSubMode !== 'coords') return undefined;
    const id = setInterval(() => {
      setCoordTimeLeft((t) => {
        if (t <= 1) { setCoordActive(false); logTraining(2); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [coordActive, mode, drillSubMode]);

  useEffect(() => {
    if (mode === 'quiz' && quizSubMode === 'viz') {
      const vd = VISUALIZATION_DRILLS[vizIndex % VISUALIZATION_DRILLS.length];
      if (vd) {
        setVizAnswered(null);
        loadBoardPosition(vd.fen, vd.fen.split(' ')[1] === 'b' ? 'black' : 'white');
      }
    }
  }, [mode, quizSubMode, vizIndex]);

  useEffect(() => {
    setCandidateSquares([]);
  }, [selectedQuizId, quizSubMode]);
  useEffect(() => {
    const t = setTimeout(() => {
      try { localStorage.setItem(LS_CUSTOM_PGN, JSON.stringify(customPgnLessons)); } catch {}
    }, 350);
    return () => clearTimeout(t);
  }, [customPgnLessons]);
  useEffect(() => {
    const t = setTimeout(() => {
      try { localStorage.setItem(LS_BLUNDER_PUZZLES, JSON.stringify(blunderPuzzles)); } catch {}
    }, 350);
    return () => clearTimeout(t);
  }, [blunderPuzzles]);
  useEffect(() => {
    if (!gameReview) return undefined;
    const t = setTimeout(() => {
      try { localStorage.setItem(LS_GAME_REVIEW, JSON.stringify(gameReview)); } catch {}
    }, 400);
    return () => clearTimeout(t);
  }, [gameReview]);
  useEffect(() => {
    const t = setTimeout(() => {
      try { localStorage.setItem(LS_GAME_ARCHIVE, JSON.stringify(gameArchive.slice(0, 25))); } catch {}
      saveArchiveToIdb(gameArchive);
    }, 400);
    return () => clearTimeout(t);
  }, [gameArchive]);

  // Altes Game-Review & Archiv erst bei Bedarf (im Tab „Partien“) asynchron mit dem vorberechneten Buch-Index anreichern
  useEffect(() => {
    if (mode !== 'pgn') return undefined;
    let cancelled = false;
    const run = async () => {
      if (gameReview && (!gameReview.opening?.name || gameReview.timeline?.[1]?.bookMoves === undefined)) {
        const enriched = await enrichLegacyGameReview(gameReview);
        if (!cancelled && enriched && enriched !== gameReview) {
          setGameReview(enriched);
        }
      }
      if (Array.isArray(gameArchive) && gameArchive.some((g) => !g?.opening?.name || g?.timeline?.[1]?.bookMoves === undefined)) {
        const enrichedList = await Promise.all(
          gameArchive.map((g) => enrichLegacyGameReview(g))
        );
        if (!cancelled) {
          setGameArchive(enrichedList);
        }
      }
    };
    run();
    return () => { cancelled = true; };
  }, [mode]);

  // Theme-Menü bei Klick außerhalb schließen
  useEffect(() => {
    if (!themeMenuOpen) return;
    const onOutsideClick = (e) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutsideClick);
    return () => window.removeEventListener('mousedown', onOutsideClick);
  }, [themeMenuOpen]);

  // Eröffnungs-Statistik beim Wechsel ins Dashboard aktualisieren
  useEffect(() => {
    if (mode === 'dashboard') {
      setOpeningStats(getOpeningProgressSummary());
    }
  }, [mode]);

  // Online/Offline & PWA Service Worker (/sw.js)
  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    try {
      if (
        typeof window !== 'undefined' &&
        'serviceWorker' in navigator &&
        window.location.protocol.startsWith('http')
      ) {
        navigator.serviceWorker
          .register('/sw.js')
          .then((reg) => {
            if (reg.active || navigator.serviceWorker.controller) setSwReady(true);
            reg.addEventListener('updatefound', () => {
              const nw = reg.installing;
              if (nw) {
                nw.addEventListener('statechange', () => {
                  if (nw.state === 'activated') setSwReady(true);
                });
              }
            });
          })
          .catch(() => {});
      }
    } catch {}

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPromptEvent(e);
    };
    const onAppInstalled = () => setInstallPromptEvent(null);
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const handleInstallPwa = async () => {
    if (!installPromptEvent) return;
    try {
      installPromptEvent.prompt();
      await installPromptEvent.userChoice;
    } catch {}
    setInstallPromptEvent(null);
  };

  // Kombiniertes Backup Export/Import
  const handleExportBackup = () => {
    try {
      const count = downloadBackupFile();
      setBackupStatus({
        type: 'success',
        text: `Backup erfolgreich heruntergeladen (${count} gespeicherte Bereiche).`
      });
    } catch (err) {
      setBackupStatus({
        type: 'error',
        text: err.message || 'Backup konnte nicht erstellt werden.'
      });
    }
  };

  const handleImportBackup = (rawJsonText) => {
    try {
      const res = importBackupText(rawJsonText);
      // Alle lokalen States direkt aus dem wiederhergestellten localStorage aktualisieren
      try {
        const t = localStorage.getItem(LS_THEME);
        if (t) setBoardTheme(t);
      } catch {}
      try { setSparringDone(JSON.parse(localStorage.getItem(LS_SPARRING_DONE) || '[]')); } catch {}
      try { setQuizSrs(JSON.parse(localStorage.getItem(LS_QUIZ_SRS) || '{}')); } catch {}
      try {
        const wp = JSON.parse(localStorage.getItem(LS_WOODPECKER) || 'null');
        if (wp) setWoodpecker(wp);
      } catch {}
      try { setReadChapters(JSON.parse(localStorage.getItem(LS_BOOK_READ) || '[]')); } catch {}
      try { setCustomPgnLessons(JSON.parse(localStorage.getItem(LS_CUSTOM_PGN) || '[]')); } catch {}
      try { setBlunderPuzzles(JSON.parse(localStorage.getItem(LS_BLUNDER_PUZZLES) || '[]')); } catch {}
      try { setGameReview(JSON.parse(localStorage.getItem(LS_GAME_REVIEW) || 'null')); } catch {}
      try { setGameArchive(JSON.parse(localStorage.getItem(LS_GAME_ARCHIVE) || '[]')); } catch {}
      setOpeningStats(getOpeningProgressSummary());
      setBackupStatus({
        type: 'success',
        text: `Backup wiederhergestellt: ${res.total} Einträge (${res.restoredStrategy} Strategie, ${res.restoredOpenings} Eröffnungen).`
      });
    } catch (err) {
      setBackupStatus({
        type: 'error',
        text: err.message || 'Fehler beim Einlesen des Backups.'
      });
    }
  };

  // Sauberer Modus-Wechsel (beendet ggf. laufenden Deep-Scan beim Wechsel zu Eröffnungen & setzt freePlayMode zurück)
  const handleSwitchMode = (nextMode) => {
    if (nextMode !== mode) {
      setFreePlayMode(false);
      setPendingPromotion(null);
      setBookAutoPlay(false);
      setActiveKeyMoment(null);
      setKeyMomentResult(null);
      if (nextMode === 'openings' && deepScanProgress) {
        deepScanCancelRef.current = true;
        stockfishRef.current?.endBatchMode();
        setDeepScanProgress(null);
      }
    }
    setMode(nextMode);
  };

  // --- SYNERGIE-HANDLER ZWISCHEN ALLEN REITERN ---
  const handleOpenOpeningPack = (packId) => {
    setOpeningsLaunchRequest({ id: Date.now(), type: 'drill', packId });
    handleSwitchMode('openings');
  };

  const handleOpenOpeningDrills = () => {
    setOpeningsLaunchRequest({ id: Date.now(), type: 'drill', packId: null });
    handleSwitchMode('openings');
  };

  const handleOpenOpeningInTheory = (moves) => {
    setOpeningsLaunchRequest({
      id: Date.now(),
      type: 'explore',
      moves: Array.isArray(moves) ? moves : [],
      baseFen: null
    });
    handleSwitchMode('openings');
  };

  const handleSaveOpeningAsDrill = (reviewObj) => {
    try {
      const op = reviewObj?.opening;
      const moves = op?.openingMoves || [];
      const title =
        op?.name && !op.name.includes('Unbekannte')
          ? `${op.name} (Eigene Partie)`
          : `${reviewObj?.whiteName || 'Weiß'} vs. ${reviewObj?.blackName || 'Schwarz'}`;
      const savedPack = saveOpeningLineAsCustomPack({
        title,
        side: reviewObj?.userSide || scanSide || 'white',
        moves,
        note: `Aus Partie ${reviewObj?.whiteName || 'Weiß'} vs. ${reviewObj?.blackName || 'Schwarz'} (${op?.eco || 'PGN'}) gespeichert.`
      });
      setOpeningStats(getOpeningProgressSummary());
      setFeedback({
        type: 'success',
        text: `Eröffnungs-Drill „${savedPack.name}“ gespeichert! Du findest ihn jetzt unter Eröffnungen → Abfrage.`
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Eröffnungs-Drill konnte nicht gespeichert werden.'
      });
    }
  };

  const handleStartCustomSparring = (targetFen, side, title = 'Eigene Stellung') => {
    const cleanG = new Chess();
    try {
      cleanG.load(targetFen);
    } catch {
      return;
    }
    const chosenSide =
      side === 'white' || side === 'black'
        ? side
        : cleanG.turn() === 'b'
        ? 'black'
        : 'white';
    setCustomSparring({
      id: `sp-custom-${Date.now()}`,
      group: 'Eigene Stellung',
      title: title || 'Eigene Sparring-Stellung',
      difficulty: 'Freies Sparring',
      goalType: 'win',
      targetMoves: 12,
      side: chosenSide,
      fen: cleanG.fen(),
      hintMove: null,
      blunderThreshold: 2.0,
      concept:
        'Spiele diese Stellung aus deinem Training frei gegen Stockfish aus. Der Live-Blunder-Wächter schlägt sofort Alarm, falls du deinen Vorteil verschenkst!',
      goalText: `Spiele die Stellung als ${chosenSide === 'white' ? 'Weiß' : 'Schwarz'} sauber aus.`
    });
    setSparringAutoOpponent(true);
    handleSwitchMode('sparring');
  };

  const handleOpenQuizCategory = (category) => {
    setEloFilter('Alle');
    setQuizFilter(category || 'Alle');
    handleSwitchMode('quiz');
  };

  const handleOpenSparringGroup = (group) => {
    setCustomSparring(null);
    setSparringGroup(group || 'Alle');
    const firstMatch =
      group && group !== 'Alle'
        ? SPARRING_ENDGAMES.find((s) => s.group === group)
        : SPARRING_ENDGAMES[0];
    if (firstMatch) setSelectedSparringId(firstMatch.id);
    handleSwitchMode('sparring');
  };

  const handlePlayBookContinuation = (san) => {
    if (!san) return;
    const temp = new Chess(game.fen());
    let mv = null;
    try {
      mv = temp.move(san);
    } catch {
      return;
    }
    if (!mv) return;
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
      text: `Buch-Alternative ${mv.san} ausprobiert. Klicke auf „Zurück zur Partie“, um zur gespielten Variante zurückzukehren.`
    });
  };

  // Stockfish Init (läuft nur außerhalb des Eröffnungs-Bereichs – maximal 1 aktiver Worker gleichzeitig!)
  useEffect(() => {
    if (isOpeningsMode) {
      deepScanCancelRef.current = true;
      stockfishRef.current = null;
      return undefined;
    }
    const sf = new StockfishManager();
    stockfishRef.current = sf;
    return () => {
      deepScanCancelRef.current = true;
      if (engineMoveTimerRef.current) clearTimeout(engineMoveTimerRef.current);
      sf.endBatchMode();
      sf.destroy();
      stockfishRef.current = null;
    };
  }, [isOpeningsMode]);

  // Woodpecker Timer
  useEffect(() => {
    if (!woodpecker.active || mode !== 'quiz') return;
    const t = setInterval(() => setWpElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [woodpecker.active, mode]);

  // Blunder Preventer 15s Blitz Timer
  useEffect(() => {
    if (mode !== 'drills' || drillSubMode !== 'blunder' || !bpTimerOn || bpAnswered) return;
    if (bpTimeLeft <= 0) {
      setBpAnswered('TIMEOUT');
      setBpScore((s) => ({ ...s, total: s.total + 1 }));
      return;
    }
    const t = setTimeout(() => setBpTimeLeft((sec) => sec - 1), 1000);
    return () => clearTimeout(t);
  }, [mode, drillSubMode, bpTimerOn, bpAnswered, bpTimeLeft]);

  // Buch Auto-Abspielen (1 Zug pro Sekunde)
  useEffect(() => {
    if (!bookAutoPlay || mode !== 'book' || !activeBookDiagram) return undefined;
    if (bookMoveIdx >= (activeBookDiagram.moves?.length || 0)) {
      setBookAutoPlay(false);
      return undefined;
    }
    const t = setTimeout(() => {
      jumpToBookMove(activeBookDiagram, bookMoveIdx + 1, true);
    }, 950);
    return () => clearTimeout(t);
  }, [bookAutoPlay, mode, activeBookDiagram, bookMoveIdx]);

  // Tastatur-Navigation im Analysebrett UND im Buch-Reiter (← / →)
  useEffect(() => {
    const isPgnAnalysis =
      mode === 'pgn' && pgnSubTab === 'analysis' && gameReview?.timeline?.length;
    const isBookNav = mode === 'book' && activeBookDiagram?.moves?.length;
    if (!isPgnAnalysis && !isBookNav) return undefined;

    const onKeyDown = (e) => {
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isPgnAnalysis) jumpToReviewPly((activeReviewPly || 0) + 1);
        else if (isBookNav) jumpToBookMove(activeBookDiagram, bookMoveIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isPgnAnalysis) jumpToReviewPly((activeReviewPly || 0) - 1);
        else if (isBookNav) jumpToBookMove(activeBookDiagram, bookMoveIdx - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, pgnSubTab, gameReview, activeReviewPly, activeBookDiagram, bookMoveIdx]);

  // SRS Hilfsfunktion (echte Leitner-Zeitintervalle!)
  const isQuizDue = (qid) => {
    const rec = quizSrs[qid];
    if (!rec) return true;
    if (rec.status === 'review') return true;
    return !rec.nextReviewAt || Date.now() >= rec.nextReviewAt;
  };

  const dueQuizCount = useMemo(
    () => STRATEGY_QUIZZES.filter((q) => isQuizDue(q.id)).length,
    [quizSrs]
  );

  const masteredQuizCount = useMemo(
    () => Object.values(quizSrs).filter((r) => (r?.box || 0) >= 2).length,
    [quizSrs]
  );

  const currentSparring = useMemo(
    () =>
      customSparring ||
      SPARRING_ENDGAMES.find((s) => s.id === selectedSparringId) ||
      SPARRING_ENDGAMES[0],
    [customSparring, selectedSparringId]
  );

  const filteredSparrings = useMemo(() => {
    if (sparringGroup === 'Alle') return SPARRING_ENDGAMES;
    return SPARRING_ENDGAMES.filter((s) => s.group === sparringGroup);
  }, [sparringGroup]);

  const filteredQuizzes = useMemo(() => {
    let list = STRATEGY_QUIZZES;
    if (eloFilter !== 'Alle') {
      list = list.filter((q) => q.eloPack === eloFilter);
    }
    if (quizFilter === 'Fällig (SRS)') {
      const due = list.filter((q) => isQuizDue(q.id));
      return due.length > 0 ? due : list;
    }
    if (quizFilter !== 'Alle') {
      list = list.filter((q) => q.category === quizFilter);
    }
    return list.length > 0 ? list : STRATEGY_QUIZZES;
  }, [eloFilter, quizFilter, quizSrs]);

  const currentQuiz = useMemo(
    () => STRATEGY_QUIZZES.find((q) => q.id === selectedQuizId) || filteredQuizzes[0] || STRATEGY_QUIZZES[0],
    [selectedQuizId, filteredQuizzes]
  );

  const ownGameBpDrills = useMemo(() => {
    return (blunderPuzzles || [])
      .filter((bp) => bp && bp.fen && bp.blunderMove && bp.bestMove && bp.blunderMove !== bp.bestMove)
      .map((bp, idx) => {
        const swap = idx % 2 === 1;
        return {
          id: `own-bp-${bp.id || idx}`,
          title: bp.title || `Eigene Partie (Zug ${bp.moveNumber || '?'})`,
          rating: 'Eigene Partie',
          side: bp.side || (bp.fen.split(' ')[1] === 'b' ? 'black' : 'white'),
          fen: bp.fen,
          optionA: swap ? { move: bp.blunderMove, label: bp.blunderMove } : { move: bp.bestMove, label: bp.bestMove },
          optionB: swap ? { move: bp.bestMove, label: bp.bestMove } : { move: bp.blunderMove, label: bp.blunderMove },
          safeOption: swap ? 'B' : 'A',
          explanation: bp.explanation || `In deiner Partie hast du ${bp.blunderMove} gespielt – stärker war ${bp.bestMove}!`
        };
      });
  }, [blunderPuzzles]);

  const activeBpPool =
    bpSource === 'own' && ownGameBpDrills.length > 0
      ? ownGameBpDrills
      : BLUNDER_PREVENTER_DRILLS;
  const currentBp = activeBpPool[bpIndex % activeBpPool.length];

  // Verpatzte Endspiele / Vorteile aus dem Partien-Archiv für Sparring "Aus meinen Partien"
  const ownGameEndgames = useMemo(() => {
    const out = [];
    for (const g of gameArchive.slice(0, 20)) {
      const userCol = g.userSide === 'black' ? 'b' : 'w';
      const tl = g.timeline || [];
      // Suche den stärksten späten Fehler (ab Halbzug 30) oder eine verpasste Gewinnchance (+2.0)
      const egErr = tl
        .filter((pt) => pt.ply >= 28 && pt.color === userCol && (pt.classification === 'blunder' || pt.classification === 'mistake') && pt.fenBefore)
        .sort((a, b) => b.drop - a.drop)[0];
      if (egErr) {
        out.push({
          id: `own-eg-${g.id}`,
          fen: egErr.fenBefore,
          side: g.userSide === 'black' ? 'black' : 'white',
          title: `${g.whiteName} vs. ${g.blackName}`,
          subtitle: `Zug ${egErr.moveNum}: -${egErr.drop} korrigieren`
        });
      }
    }
    return out;
  }, [gameArchive]);

  // Persönliche Buch-Empfehlungen ("Empfohlen für dich") aus dem Partien-Archiv
  const recommendedChapterIds = useMemo(() => {
    const ids = [];
    const add = (id) => { if (id && !ids.includes(id)) ids.push(id); };
    const recent = gameArchive.slice(0, 15);
    const pTot = { opening: 0, midgame: 0, endgame: 0 };
    const rTot = { hanging: 0, tactic: 0, bad_trade: 0 };
    for (const g of recent) {
      pTot.opening += g.phaseBlunders?.opening || 0;
      pTot.midgame += g.phaseBlunders?.midgame || 0;
      pTot.endgame += g.phaseBlunders?.endgame || 0;
      rTot.hanging += g.reasonCounts?.hanging || 0;
      rTot.tactic += g.reasonCounts?.tactic || 0;
      rTot.bad_trade += g.reasonCounts?.bad_trade || 0;
      (g.gameThemes || []).forEach((th) => { if (th.bookChapterId) add(th.bookChapterId); });
    }
    if (pTot.endgame >= pTot.midgame && pTot.endgame > 0) add('ch-10-rook-endgames');
    if (rTot.bad_trade > 0) add('ch-14-endgame-transitions');
    if (pTot.midgame > 0) add('ch-4-prophylaxis-calc');
    if (pTot.opening > 0) add('ch-9-opening-bridge');
    if (ids.length === 0) add('ch-1-imbalances');
    return ids.slice(0, 3);
  }, [gameArchive]);

  const allSolitaireGames = useMemo(
    () => [...customSolitaireGames, ...SOLITAIRE_GAMES],
    [customSolitaireGames]
  );
  const currentSolitaire = useMemo(
    () => allSolitaireGames.find((g) => g.id === selectedSolitaireId) || allSolitaireGames[0],
    [allSolitaireGames, selectedSolitaireId]
  );

  const currentChapter = useMemo(
    () => CHESS_BOOK_CHAPTERS.find((c) => c.id === selectedChapterId) || CHESS_BOOK_CHAPTERS[0],
    [selectedChapterId]
  );

  const currentBlunderPuzzle = useMemo(
    () => blunderPuzzles.find((b) => b.id === selectedBlunderId) || blunderPuzzles[0] || null,
    [blunderPuzzles, selectedBlunderId]
  );

  const currentPgnLesson = useMemo(
    () => customPgnLessons.find((l) => l.id === selectedPgnId) || customPgnLessons[0] || null,
    [customPgnLessons, selectedPgnId]
  );

  const playMoveSound = (isCapture = false, isCheck = false) => {
    playChessSound(isCheck ? 'check' : isCapture ? 'capture' : 'move', false);
  };

  const loadBoardPosition = (targetFen, orientation = 'white') => {
    if (engineMoveTimerRef.current) clearTimeout(engineMoveTimerRef.current);
    const g = new Chess();
    try { g.load(targetFen); } catch { g.reset(); }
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

  // Modus-Lade-Effekte
  useEffect(() => {
    if (mode === 'sparring' && currentSparring) {
      loadBoardPosition(currentSparring.fen, currentSparring.side);
      setSparringHintLevel(0);
      setUserMovesCount(0);
      setSmartWinStreak(0);
    }
  }, [mode, currentSparring]);

  // Bei Gruppenwechsel im Sparring automatisch auf erste passende Stellung springen
  useEffect(() => {
    if (mode !== 'sparring' || customSparring || filteredSparrings.length === 0) return;
    if (!filteredSparrings.some((s) => s.id === selectedSparringId)) {
      setSelectedSparringId(filteredSparrings[0].id);
    }
  }, [mode, customSparring, filteredSparrings, selectedSparringId]);

  // Bei Filterwechsel im Plan-Quiz auf erste passende Aufgabe springen (NICHT wenn gerade gelöst, damit Erklärungen lesbar bleiben!)
  useEffect(() => {
    if (mode !== 'quiz' || quizPhase === 'done' || filteredQuizzes.length === 0) return;
    if (!filteredQuizzes.some((q) => q.id === selectedQuizId)) {
      setSelectedQuizId(filteredQuizzes[0].id);
    }
  }, [mode, quizPhase, filteredQuizzes, selectedQuizId]);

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
        setBpTimeLeft(15);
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

  const needsLiveEngine =
    !isOpeningsMode &&
    (freePlayMode ||
      mode === 'sparring' ||
      mode === 'pgn' ||
      (mode === 'drills' && drillSubMode === 'solitaire'));
  const needsMultiPv =
    freePlayMode ||
    (mode === 'pgn' && (pgnSubTab === 'analysis' || pgnSubTab === 'blunders')) ||
    (mode === 'drills' && drillSubMode === 'solitaire');

  // Optionale Lichess Syzygy 7-Steiner-Tablebase im Endspiel-Sparring (nur bei Internet & <= 7 Steine)
  useEffect(() => {
    if (mode !== 'sparring' || isOffline || countPiecesInFen(fen) > 7) {
      setSyzygyResult(null);
      return undefined;
    }
    const ctrl = new AbortController();
    let active = true;
    querySyzygyTablebase(fen, ctrl.signal).then((res) => {
      if (active) setSyzygyResult(res);
    });
    return () => {
      active = false;
      ctrl.abort();
    };
  }, [mode, fen, isOffline]);

  // Stockfish Live-Analyse (pausiert im Dashboard, Quiz, Blunder-Preventer & Buch -> 0 % CPU-Last!)
  useEffect(() => {
    if (isOpeningsMode || deepScanProgress) return;
    if (!needsLiveEngine) {
      stockfishRef.current?.stop();
      setEngineEval({ ...runFallbackEngine(fen), fen });
      return;
    }
    if (!stockfishRef.current) return;
    stockfishRef.current.analyze(
      fen,
      (res) => {
        if (!res) return;
        setEngineEval({ ...res, fen });

        if (res.source && res.source.includes('Stockfish')) {
          lastStockfishFenRef.current = fen;
        }

        if (
          mode === 'sparring' &&
          !freePlayMode &&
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
              if (engineMoveTimerRef.current) clearTimeout(engineMoveTimerRef.current);
              setIsEngineThinking(false);
              setSparringBlunderCount((c) => c + 1);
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
      },
      { multiPv: needsMultiPv }
    );
  }, [fen, mode, isOpeningsMode, needsLiveEngine, needsMultiPv, currentSparring, freePlayMode, deepScanProgress]);

  // Sparring: Auto-Gegner (wenn aktiv) + Game-Over- & Remis-Rettung-Check
  useEffect(() => {
    if (mode !== 'sparring' || !currentSparring || blunderAlert || freePlayMode) return;
    const g = new Chess(fen);
    if (g.isGameOver()) {
      setIsEngineThinking(false);
      handleSparringGameOver(g);
      return;
    }

    const userTurnChar = currentSparring.side === 'white' ? 'w' : 'b';
    if (!sparringAutoOpponent || g.turn() === userTurnChar) {
      opponentWaitStartRef.current = { fen: '', time: 0 };
      return;
    }

    setIsEngineThinking(true);
    if (engineMoveTimerRef.current) clearTimeout(engineMoveTimerRef.current);

    if (opponentWaitStartRef.current.fen !== fen) {
      opponentWaitStartRef.current = { fen, time: Date.now() };
    }

    const sfReadyForFen =
      engineEval?.fen === fen &&
      Boolean(engineEval?.bestMove?.from && engineEval?.bestMove?.to) &&
      Boolean(engineEval?.source?.includes('Stockfish'));
    const sfUnavailable =
      !stockfishRef.current || !stockfishRef.current.ready || stockfishRef.current.failed;
    const waitedMs = Date.now() - opponentWaitStartRef.current.time;

    // Auf Stockfish warten (statt nach 620ms auf Stockfish Max blind einen Zufallszug zu ziehen!)
    const delayMs = sfReadyForFen
      ? 420
      : sfUnavailable
      ? 520
      : Math.max(250, 2200 - waitedMs);

    engineMoveTimerRef.current = setTimeout(() => {
      if (blunderAlert) return;
      const currentBoard = new Chess(fen);
      if (currentBoard.isGameOver()) return;

      let moved = null;
      const legals = currentBoard.moves({ verbose: true });
      const mistakeChance =
        sparringDifficulty === 'club' ? 0.35 : sparringDifficulty === 'turnier' ? 0.12 : 0;

      if (sparringDifficulty === 'tricky' && Math.random() < 0.45 && legals.length > 0) {
        const trickyMoves = legals.filter((m) => m.san.includes('+') || m.captured);
        if (trickyMoves.length > 0) {
          moved = currentBoard.move(trickyMoves[0]);
        }
      }

      if (
        Math.random() > mistakeChance &&
        engineEval?.fen === fen &&
        engineEval?.bestMove?.from &&
        engineEval?.bestMove?.to
      ) {
        try {
          moved = currentBoard.move({
            from: engineEval.bestMove.from,
            to: engineEval.bestMove.to,
            promotion: 'q'
          });
        } catch {
          moved = null;
        }
      }

      if (!moved && legals.length > 0) {
        const choice = legals[Math.floor(Math.random() * Math.min(3, legals.length))];
        moved = currentBoard.move(choice);
      }

      if (moved) {
        waitingBlunderCheckRef.current = false;
        setGame(currentBoard);
        setFen(currentBoard.fen());
        setFenHistory((prev) => [...prev, currentBoard.fen()]);
        setMoveHistory((prev) => [...prev, moved.san]);
        playMoveSound(Boolean(moved.captured));
        setIsEngineThinking(false);

        // Remis-Rettung auch im Auto-Gegner-Modus sauber als gemeistert werten!
        const userSign = currentSparring.side === 'white' ? 1 : -1;
        const evalForUserNow = (engineEval?.numericEval || 0) * userSign;
        if (
          currentSparring.goalType === 'draw' &&
          userMovesCount >= currentSparring.targetMoves &&
          evalForUserNow >= -1.2 &&
          !sparringDone.includes(currentSparring.id)
        ) {
          markSparringSolved(
            `Stark verteidigt! ${currentSparring.targetMoves} Züge Remis gegen Stockfish gehalten.`
          );
        }
      }
    }, delayMs);

    return () => {
      if (engineMoveTimerRef.current) clearTimeout(engineMoveTimerRef.current);
    };
  }, [fen, mode, currentSparring, sparringAutoOpponent, sparringDifficulty, engineEval, blunderAlert, freePlayMode, userMovesCount, sparringDone]);

  const markSparringSolved = (msg) => {
    logTraining(2);
    const totalTries = Math.max(1, userMovesCount + sparringBlunderCount);
    const prec = Math.max(50, Math.min(100, Math.round((1 - sparringBlunderCount / totalTries) * 100)));
    setSparringPrecision(prec);
    if (!currentSparring.id.startsWith('sp-custom-')) {
      setSparringDone((prev) =>
        prev.includes(currentSparring.id) ? prev : [...prev, currentSparring.id]
      );
    }
    if (sparringExam?.active) {
      const nextPassed = sparringExam.passed + 1;
      const nextIdx = sparringExam.index + 1;
      if (nextIdx >= sparringExam.ids.length) {
        setSparringExam(null);
        setSparringMedals((m) => ({ ...m, goldExam: true }));
        setFeedback({ type: 'success', text: `🏆 Endspiel-Prüfung bestanden! (${nextPassed}/${sparringExam.ids.length} gemeistert!)` });
      } else {
        const nextId = sparringExam.ids[nextIdx];
        setSparringExam({ ...sparringExam, index: nextIdx, passed: nextPassed });
        setSelectedSparringId(nextId);
        setFeedback({ type: 'success', text: `Prüfung ${nextPassed}/${sparringExam.ids.length} bestanden! Weiter zur nächsten Stellung…` });
      }
      return;
    }
    setFeedback({ type: 'success', text: msg });
  };

  const handleSparringGameOver = (boardObj) => {
    const userTurnChar = currentSparring.side === 'white' ? 'w' : 'b';
    if (boardObj.isCheckmate()) {
      if (boardObj.turn() !== userTurnChar) {
        markSparringSolved('Schachmatt! Stellung souverän gewonnen!');
      } else {
        setFeedback({ type: 'error', text: 'Matt gesetzt. Klicke auf „Zug zurück“ oder „Neu starten“.' });
      }
    } else if (boardObj.isDraw() || boardObj.isStalemate()) {
      if (currentSparring.goalType === 'draw') {
        markSparringSolved('Perfekt! Exaktes Remis gerettet!');
      } else {
        setFeedback({ type: 'warning', text: 'Remis / Patt – in dieser Gewinnstellung kannst du mehr herausholen.' });
      }
    }
  };

  const handleUndoSparring = () => {
    if (sparringExam?.active) {
      setFeedback({ type: 'warning', text: 'Im Prüfungsmodus ist „Zug zurück“ deaktiviert!' });
      return;
    }
    if (engineMoveTimerRef.current) clearTimeout(engineMoveTimerRef.current);
    setIsEngineThinking(false);
    setBlunderAlert(null);
    waitingBlunderCheckRef.current = false;
    const userTurnChar = currentSparring.side === 'white' ? 'w' : 'b';
    let targetIdx = fenHistory.length - 2;
    if (sparringAutoOpponent) {
      while (targetIdx > 0) {
        if (new Chess(fenHistory[targetIdx]).turn() === userTurnChar) break;
        targetIdx--;
      }
    }
    targetIdx = Math.max(0, targetIdx);
    const restoredFen = fenHistory[targetIdx];
    setGame(new Chess(restoredFen));
    setFen(restoredFen);
    setFenHistory((prev) => prev.slice(0, targetIdx + 1));
    setMoveHistory((prev) => prev.slice(0, targetIdx));
    setUserMovesCount((c) => Math.max(0, c - 1));
    setSmartWinStreak(0);
    setSelectedSquare(null);
    setLegalTargets([]);
    setFeedback({ type: 'info', text: 'Zug zurückgenommen – versuche einen besseren Zug!' });
  };

  const handleUndoFreeBoard = () => {
    if (fenHistory.length <= 1) return;
    const nextHist = fenHistory.slice(0, -1);
    const prevFen = nextHist[nextHist.length - 1];
    setGame(new Chess(prevFen));
    setFen(prevFen);
    setFenHistory(nextHist);
    setMoveHistory((prev) => prev.slice(0, -1));
    setSelectedSquare(null);
    setLegalTargets([]);
  };

  // --- QUIZ & SRS UPDATE ---
  const updateQuizSrs = (qid, hadMistake) => {
    setQuizSrs((prev) => {
      const old = prev[qid] || { box: 0 };
      if (hadMistake) {
        return {
          ...prev,
          [qid]: { box: 1, status: 'review', nextReviewAt: Date.now() }
        };
      }
      const nextBox = Math.min(4, (old.box || 0) + 1);
      const days = SRS_INTERVAL_DAYS[nextBox] || 1;
      return {
        ...prev,
        [qid]: {
          box: nextBox,
          status: 'mastered',
          nextReviewAt: Date.now() + days * 24 * 60 * 60 * 1000
        }
      };
    });
  };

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
      updateQuizSrs(currentQuiz.id, true);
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
    setEloFilter('Alle');
    setQuizFilter('Alle');
    setSelectedQuizId(STRATEGY_QUIZZES[0].id);
  };

  // --- BUCH ---
  const jumpToBookMove = (diagram, targetIdx, fromAutoPlay = false) => {
    if (!diagram) return;
    if (!fromAutoPlay) setBookAutoPlay(false);
    const g = new Chess();
    try { g.load(diagram.fen); } catch { g.reset(); }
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
    if (safeIdx > 0) playMoveSound(false);
  };

  // --- ANALYSEBRETT ---
  const jumpToReviewPly = (plyIdx) => {
    if (!gameReview?.timeline?.length) return;
    const safeIdx = Math.max(0, Math.min(gameReview.timeline.length - 1, plyIdx));
    const pt = gameReview.timeline[safeIdx];
    setActiveKeyMoment(null);
    setKeyMomentResult(null);
    linePlayTimerRef.current.forEach((t) => clearTimeout(t));
    linePlayTimerRef.current = [];
    setIsPlayingLine(false);
    setOpponentThreat(null);
    setGapSaveNotice('');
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
        text: `Zug ${pt.moveNum} (${pt.san}) • ${meta.symbol} ${meta.label}${
          pt.bestMove &&
          pt.bestMove !== pt.san &&
          ['inaccuracy', 'mistake', 'blunder'].includes(pt.classification)
            ? ` • Besser: ${pt.bestMove}`
            : ''
        } • Eval ${pt.evalWhite >= 0 ? '+' : ''}${pt.evalWhite}`
      });
    }
  };

  // --- USERNAME FETCH + FAST/DEEP SCAN ---
  const handleFetchGames = async () => {
    setFetchError('');
    const cleanU = (fetchUsername || '').trim();
    if (cleanU) {
      setSavedUsernames((prev) => {
        const next = { ...prev, [fetchPlatform]: cleanU };
        try { localStorage.setItem(LS_USERNAMES, JSON.stringify(next)); } catch {}
        return next;
      });
    }
    setIsFetchingGames(true);
    try {
      const games =
        fetchPlatform === 'chesscom'
          ? await fetchChessComGames(fetchUsername, 15)
          : await fetchLichessGames(fetchUsername, 15);
      setFetchedGames(games);
    } catch (err) {
      setFetchError(err.message || 'Fehler beim Laden der Partien.');
    } finally {
      setIsFetchingGames(false);
    }
  };

  const applyGameReport = (report) => {
    setGameReview(report);
    setGameArchive((prev) => [report, ...prev.filter((r) => r.id !== report.id)].slice(0, 500));
    setActiveReviewPly(0);
    setIsExploringAnalysis(false);
    setShowOwnGameArrow(false);
    if (report.blunders.length > 0) {
      setBlunderPuzzles((prev) => {
        const seen = new Set(prev.map((p) => `${p.fen}|${p.blunderMove}`));
        const fresh = report.blunders.filter(
          (b) => !seen.has(`${b.fen}|${b.blunderMove}`)
        );
        return [...fresh, ...prev];
      });
      setSelectedBlunderId(report.blunders[0].id);
    }
    setFeedback({
      type: 'success',
      text: `Auswertung fertig (${report.isDeep ? 'Stockfish Deep-Scan' : 'Sofort-Scan'}): Weiß ${report.whiteAccuracy}% • Schwarz ${report.blackAccuracy}% • ${report.blunders.length} Patzer gefunden.`
    });
  };

  const handleFastScan = async () => {
    setScanError('');
    try {
      const report = await analyzeOwnGame(scanPgnInput, scanSide, 5);
      applyGameReport(report);
    } catch (err) {
      setScanError(err.message || 'Fehler beim Scannen.');
    }
  };

  const handleCancelDeepScan = () => {
    deepScanCancelRef.current = true;
    stockfishRef.current?.endBatchMode();
    setDeepScanProgress(null);
    setFeedback({ type: 'info', text: 'Stockfish Deep-Scan abgebrochen.' });
  };

  const handleDeepScan = async () => {
    setScanError('');
    deepScanCancelRef.current = false;
    setDeepScanProgress({ current: 0, total: 1 });
    try {
      const report = await analyzeOwnGameDeep(
        scanPgnInput,
        scanSide,
        stockfishRef.current,
        (current, total) => setDeepScanProgress({ current, total }),
        5,
        () => deepScanCancelRef.current
      );
      if (!deepScanCancelRef.current) {
        applyGameReport(report);
      }
    } catch (err) {
      if (!err?.isCancelled && err?.message !== 'DEEP_SCAN_CANCELLED') {
        setScanError(err.message || 'Fehler beim Stockfish Deep-Scan.');
      }
    } finally {
      setDeepScanProgress(null);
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
    return (piece.color === 'w' && to[1] === '8') || (piece.color === 'b' && to[1] === '1');
  };

  const executeMove = (from, to, promotion = 'q') => {
    const temp = new Chess(game.fen());
    const mv = temp.move({ from, to, promotion });
    if (!mv) return false;

    // 0. SELBST ZIEHEN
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
        text: `Selbst ziehen (${mv.san}) • Am Zug: ${temp.turn() === 'w' ? 'Weiß' : 'Schwarz'} • Der türkise Pfeil zeigt Stockfishs Empfehlung.`
      });
      return true;
    }

    // 1. SPARRING
    if (mode === 'sparring') {
      const userTurnChar = currentSparring.side === 'white' ? 'w' : 'b';
      const isUsersTurn = game.turn() === userTurnChar;
      if (sparringAutoOpponent && (!isUsersTurn || isEngineThinking)) return false;

      const userSign = currentSparring.side === 'white' ? 1 : -1;
      const evalForUserNow = (engineEval?.numericEval || 0) * userSign;

      if (isUsersTurn) {
        const isEngineReadyForThisFen =
          engineEval?.source?.includes('Stockfish') &&
          lastStockfishFenRef.current === fen;
        const playedEngineBest =
          (engineEval?.bestMove?.san && mv.san === engineEval.bestMove.san) ||
          (moveHistory.length === 0 && mv.san === currentSparring.hintMove);

        if (isEngineReadyForThisFen && !playedEngineBest) {
          preMoveEvalRef.current = evalForUserNow;
          waitingBlunderCheckRef.current = true;
        } else {
          preMoveEvalRef.current = null;
          waitingBlunderCheckRef.current = false;
        }
        setBlunderAlert(null);
        setUserMovesCount((c) => c + 1);
        setSparringHintLevel(0);

        // Smarte Gewinn-Erkennung (>= +6.0 über 2 Züge)
        if (currentSparring.goalType === 'win' && evalForUserNow >= 6.0) {
          setSmartWinStreak((s) => s + 1);
        } else {
          setSmartWinStreak(0);
        }
      } else {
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
        userMovesCount >= currentSparring.targetMoves &&
        evalForUserNow >= -1.2
      ) {
        markSparringSolved(`Stark verteidigt! ${currentSparring.targetMoves} Züge Remis gehalten.`);
      }
      return true;
    }

    // 2. QUIZ + WOODPECKER + SRS + LICHESS TAGESPUZZLE
    if (mode === 'quiz') {
      if (lichessPuzzle) {
        const expected = lichessPuzzle.solution[lichessPuzzle.step || 0];
        if (!expected) return false;
        if (mv.san === expected) {
          playMoveSound(Boolean(mv.captured));
          const nextStep = (lichessPuzzle.step || 0) + 1;
          let boardNow = new Chess(temp.fen());
          let finalStep = nextStep;
          if (nextStep < lichessPuzzle.solution.length) {
            try {
              const reply = boardNow.move(lichessPuzzle.solution[nextStep]);
              if (reply) finalStep = nextStep + 1;
            } catch {}
          }
          setGame(boardNow);
          setFen(boardNow.fen());
          setMoveHistory((prev) => [...prev, mv.san]);
          setSelectedSquare(null);
          setLegalTargets([]);
          setLichessPuzzle((p) => (p ? { ...p, step: finalStep } : null));
          if (finalStep >= lichessPuzzle.solution.length) {
            logTraining(2);
            setFeedback({ type: 'success', text: `Stark! Lichess-Tagespuzzle (${lichessPuzzle.rating} Elo) komplett gelöst!` });
          } else {
            setFeedback({ type: 'success', text: `Richtig (${mv.san})! Finde den nächsten Zug!` });
          }
          return true;
        }
        setFeedback({ type: 'error', text: `${mv.san} ist nicht die Lichess-Lösung – versuche einen anderen Zug!` });
        return false;
      }
      if (quizPhase === 'plan') {
        setFeedback({ type: 'warning', text: 'Wähle zuerst rechts den richtigen Plan (A, B oder C)!' });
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

        if (!quizHadMistake) setQuizStreak((s) => s + 1);
        updateQuizSrs(currentQuiz.id, quizHadMistake);

        if (woodpecker.active && !woodpecker.solvedIds.includes(currentQuiz.id)) {
          setWoodpecker((prev) => {
            const nextSolved = [...prev.solvedIds, currentQuiz.id];
            const nextCorrect = prev.correctFirstTry + (quizHadMistake ? 0 : 1);
            const finished = nextSolved.length >= STRATEGY_QUIZZES.length;
            if (finished) {
              setWoodpeckerHistory((h) => [
                ...h.slice(-9),
                { cycle: prev.cycle, sec: wpElapsedSec, acc: Math.round((nextCorrect / STRATEGY_QUIZZES.length) * 100) }
              ]);
            }
            const newBest =
              finished && (prev.bestTimeSec === null || wpElapsedSec < prev.bestTimeSec)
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

        setFeedback({ type: 'success', text: `Perfekt getroffen (${mv.san})! ${currentQuiz.afterMoveNote}` });
        return true;
      } else {
        setQuizHadMistake(true);
        setQuizStreak(0);
        updateQuizSrs(currentQuiz.id, true);
        setFeedback({ type: 'error', text: `${mv.san} passt nicht zum Plan. Versuche es nochmal oder klicke auf „Tipp“!` });
        return false;
      }
    }

    // 3. SOLITAIRE CHESS (mit Stockfish-Teilpunkten: 2/3 Pkt für starke Alternativen!)
    if (mode === 'drills' && drillSubMode === 'solitaire') {
      const expectedSan = currentSolitaire.moves[solStep];
      if (!expectedSan) return false;

      const advanceMasterReply = (boardAfterUser, nextStepIdx) => {
        if (nextStepIdx < currentSolitaire.moves.length) {
          const replySan = currentSolitaire.moves[nextStepIdx];
          setTimeout(() => {
            const rb = new Chess(boardAfterUser.fen());
            const rm = rb.move(replySan);
            if (rm) {
              setGame(rb);
              setFen(rb.fen());
              setMoveHistory((p) => [...p, rm.san]);
              setSolStep(nextStepIdx + 1);
            }
          }, 380);
        }
      };

      if (mv.san === expectedSan) {
        const earned = solAttempts === 0 ? 3 : 1;
        setSolPoints((p) => {
          const nextPts = p + earned;
          const nextMax = solMaxPoints + 3;
          const estElo = Math.round(1300 + (nextPts / Math.max(1, nextMax)) * 950);
          setSolitaireBestMap((prevMap) =>
            estElo > (prevMap[currentSolitaire.id] || 0)
              ? { ...prevMap, [currentSolitaire.id]: estElo }
              : prevMap
          );
          return nextPts;
        });
        setSolMaxPoints((m) => m + 3);
        setSolAttempts(0);
        setGame(temp);
        setFen(temp.fen());
        setMoveHistory((p) => [...p, mv.san]);
        setSelectedSquare(null);
        setLegalTargets([]);
        playMoveSound(Boolean(mv.captured));
        const nextStep = solStep + 1;
        setSolStep(nextStep);
        setFeedback({
          type: 'success',
          text: `+${earned} Punkte! Meisterzug ${mv.san} getroffen. ${currentSolitaire.notes?.[solStep] || ''}`
        });
        advanceMasterReply(temp, nextStep);
        return true;
      }

      // Prüfe ob der Zug eine starke Stockfish-Alternative (in TopLines innerhalb 0.4 Bauern) ist!
      const topLines = engineEval?.fen === fen ? engineEval.topLines || [] : [];
      const bestLine = topLines[0];
      const matchedAlt = topLines.find(
        (l) =>
          l.san === mv.san &&
          bestLine &&
          Math.abs((bestLine.numericEval || 0) - (l.numericEval || 0)) <= 0.45
      );
      if (matchedAlt && solAttempts === 0) {
        setSolPoints((p) => p + 2);
        setSolMaxPoints((m) => m + 3);
        setSolAttempts(0);
        // Spiele den echten Meisterzug weiter, damit die Partie synchron bleibt
        const masterG = new Chess(game.fen());
        const masterMv = masterG.move(expectedSan);
        if (masterMv) {
          setGame(masterG);
          setFen(masterG.fen());
          setMoveHistory((p) => [...p, masterMv.san]);
          setSelectedSquare(null);
          setLegalTargets([]);
          playMoveSound(Boolean(masterMv.captured));
          const nextStep = solStep + 1;
          setSolStep(nextStep);
          setFeedback({
            type: 'success',
            text: `+2 Punkte! Starke Stockfish-Alternative (${mv.san})! Die Meisterpartie ging mit ${masterMv.san} weiter.`
          });
          advanceMasterReply(masterG, nextStep);
          return true;
        }
      }

      setSolAttempts((a) => a + 1);
      setFeedback({
        type: 'warning',
        text: `Nicht der Meisterzug (${mv.san}). Versuche es nochmal oder klicke auf „Meisterzug zeigen“!`
      });
      return false;
    }

    // 4. EIGENE PARTIEN (Patzer + Analysebrett + Studien)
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
      setFeedback({
        type: moveHistory.length === 0 && mv.san === currentBlunderPuzzle.bestMove ? 'success' : 'info',
        text:
          moveHistory.length === 0 && mv.san === currentBlunderPuzzle.bestMove
            ? `Volltreffer (${mv.san})! Ziehe jetzt gerne frei weiter mit Stockfish.`
            : `Ausprobiert (${mv.san}) – Stockfish bewertet live mit.`
      });
      return true;
    }

    if (mode === 'pgn' && pgnSubTab === 'analysis') {
      if (activeKeyMoment && !keyMomentResult) {
        if (mv.san === activeKeyMoment.san) {
          setKeyMomentResult({
            solved: false,
            text: `Das war genau dein Partie-Fehler (${mv.san})!`
          });
          setFeedback({
            type: 'error',
            text: `Das war dein Partie-Fehler (${mv.san}). Rot zeigt deinen Zug, Grün den besseren Zug (${activeKeyMoment.bestMove || 'Engine'}).`
          });
          return false;
        }
        const isExactBest =
          activeKeyMoment.bestMove && mv.san === activeKeyMoment.bestMove;
        setGame(temp);
        setFen(temp.fen());
        setFenHistory((prev) => [...prev, temp.fen()]);
        setMoveHistory((prev) => [...prev, mv.san]);
        setSelectedSquare(null);
        setLegalTargets([]);
        playMoveSound(Boolean(mv.captured), temp.inCheck());
        setKeyMomentResult({
          solved: true,
          text: isExactBest
            ? `Volltreffer! ${mv.san} ist der beste Zug!`
            : `Guter Versuch (${mv.san})! Vergleiche mit dem besten Zug:`
        });
        setFeedback({
          type: isExactBest ? 'success' : 'info',
          text: isExactBest
            ? `Stark gelöst! ${mv.san} korrigiert deinen Partie-Fehler.`
            : `Du hast ${mv.san} probiert. Bester Zug war ${activeKeyMoment.bestMove || 'Engine-Empfehlung'}.`
        });
        return true;
      }

      const nextPly = (activeReviewPly || 0) + 1;
      const nextGameMove =
        !isExploringAnalysis && gameReview?.timeline?.[nextPly]
          ? gameReview.timeline[nextPly]
          : null;
      if (nextGameMove && mv.san === nextGameMove.san) {
        jumpToReviewPly(nextPly);
        playMoveSound(Boolean(mv.captured));
        return true;
      }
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

    if (mode === 'pgn' && pgnSubTab === 'studies' && currentPgnLesson) {
      const expected = currentPgnLesson.mainLine[pgnStep];
      if (expected && mv.san === expected) {
        setGame(temp);
        setFen(temp.fen());
        setMoveHistory((p) => [...p, mv.san]);
        const nextStep = pgnStep + 1;
        setPgnStep(nextStep);
        setSelectedSquare(null);
        setLegalTargets([]);
        playMoveSound(Boolean(mv.captured));
        if (nextStep >= currentPgnLesson.mainLine.length) {
          setFeedback({ type: 'success', text: `Studie gemeistert! ${currentPgnLesson.mainLineComment}` });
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
                setMoveHistory((p) => [...p, rm.san]);
                setPgnStep(nextStep + 1);
              }
            }, 340);
          }
        }
        return true;
      }
    }

    // Freie Analyse (Ich / Buch – im Buch mit optionalem Mitspielen-Modus!)
    if (mode === 'book' && activeBookDiagram) {
      setBookAutoPlay(false);
      const expectedBookSan = activeBookDiagram.moves?.[bookMoveIdx];
      if (expectedBookSan && mv.san === expectedBookSan) {
        setBookMoveIdx((idx) => idx + 1);
        if (bookPlayAlongMode) {
          logTraining(1);
          setFeedback({ type: 'success', text: `Perfekt mitgespielt: ${mv.san}!` });
        }
      } else if (bookPlayAlongMode && expectedBookSan) {
        setFeedback({ type: 'warning', text: `Im Buch-Diagramm folgt hier ${expectedBookSan} – probiere es nochmal!` });
        return false;
      }
    }
    setGame(temp);
    setFen(temp.fen());
    setFenHistory((prev) => [...prev, temp.fen()]);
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
    if (mode === 'drills' && drillSubMode === 'tactic_scan' && tacticScanActive && tacticScanTarget) {
      if (tacticScanTarget.targets.includes(square)) {
        playMoveSound(false);
        setTacticScanScore((s) => s + 1);
        setTacticScanFeedback({ ok: true, text: `✓ Volltreffer auf ${square}!` });
        loadNextTacticScanChallenge();
      } else {
        setTacticScanFeedback({ ok: false, text: `✗ ${square} passt nicht – schau genau nach Schachs / hängenden Figuren!` });
      }
      return;
    }

    if (mode === 'drills' && drillSubMode === 'coords' && coordActive) {
      if (square === coordTarget) {
        playMoveSound(false);
        setCoordScore((s) => {
          const next = s + 1;
          if (next > coordBest) {
            setCoordBest(next);
            try { localStorage.setItem(LS_COORD_BEST, String(next)); } catch {}
          }
          return next;
        });
        setCoordFeedback({ ok: true, text: `✓ ${square} richtig!` });
        setCoordTarget(randomSquare());
      } else {
        setCoordFeedback({ ok: false, text: `✗ Das war ${square} – gesucht: ${coordTarget}` });
      }
      return;
    }

    if (mode === 'quiz' && quizSubMode !== 'viz' && candidateMode && quizPhase === 'plan' && candidateSquares.length < 2) {
      setCandidateSquares((prev) =>
        prev.includes(square) ? prev.filter((s) => s !== square) : [...prev, square].slice(0, 2)
      );
      return;
    }
    if (mode === 'quiz' && candidateMode && candidateSquares.length > 0 && quizPhase === 'plan') {
      candidateSquares.forEach((sq) => {
        styles[sq] = {
          backgroundColor: 'rgba(99, 102, 241, 0.55)',
          boxShadow: 'inset 0 0 0 3px rgba(165, 180, 252, 0.95)'
        };
      });
    }
    if (selectedSquare) {
      if (selectedSquare === square) {
        setSelectedSquare(null);
        setLegalTargets([]);
        return;
      }
      if (attemptMove(selectedSquare, square) || isPromotionMove(selectedSquare, square)) {
        return;
      }
    }
    const piece = game.get(square);
    if (piece && piece.color === game.turn()) {
      setSelectedSquare(square);
      const moves = game.moves({ square, verbose: true });
      setLegalTargets(moves.map((m) => ({ square: m.to, isCapture: Boolean(m.captured) })));
    } else {
      setSelectedSquare(null);
      setLegalTargets([]);
    }
  };

  const handlePieceDrop = ({ sourceSquare, targetSquare }) => {
    if (!targetSquare) return false;
    return attemptMove(sourceSquare, targetSquare);
  };

  // Pfeile: Engine-Bestzug als primitive Strings entkoppeln, damit <Chessboard> nicht bei jedem Stockfish-Tick neu rendert!
  const isSparringStockfishTurn =
    mode === 'sparring' &&
    currentSparring &&
    game.turn() !== (currentSparring.side === 'white' ? 'w' : 'b');

  const needsEngineArrow =
    freePlayMode ||
    (mode === 'sparring' &&
      ((!sparringAutoOpponent && isSparringStockfishTurn) ||
        (!isSparringStockfishTurn && sparringHintLevel >= 1))) ||
    (mode === 'pgn' && showOwnGameArrow);

  const engineArrowFrom =
    needsEngineArrow && engineEval?.fen === fen
      ? engineEval?.bestMove?.from || null
      : null;
  const engineArrowTo =
    needsEngineArrow && engineEval?.fen === fen
      ? engineEval?.bestMove?.to || null
      : null;

  const boardArrows = useMemo(() => {
    const arrows = [];
    const sanToArrow = (san, color) => {
      if (!san) return null;
      try {
        const tmp = new Chess(fen);
        const m = tmp.move(san);
        if (m) return { startSquare: m.from, endSquare: m.to, color };
      } catch {
        return null;
      }
      return null;
    };

    if (freePlayMode) {
      if (engineArrowFrom && engineArrowTo) {
        return [{ startSquare: engineArrowFrom, endSquare: engineArrowTo, color: '#06b6d4' }];
      }
      return EMPTY_ARROWS;
    }

    if (mode === 'drills') return EMPTY_ARROWS;

    if (mode === 'sparring' && currentSparring) {
      if (!sparringAutoOpponent && isSparringStockfishTurn) {
        if (engineArrowFrom && engineArrowTo) {
          arrows.push({ startSquare: engineArrowFrom, endSquare: engineArrowTo, color: '#f97316' });
        }
      } else if (!isSparringStockfishTurn && sparringHintLevel >= 2) {
        if (engineArrowFrom && engineArrowTo) {
          arrows.push({ startSquare: engineArrowFrom, endSquare: engineArrowTo, color: '#06b6d4' });
        } else if (moveHistory.length === 0 && currentSparring.hintMove) {
          const a = sanToArrow(currentSparring.hintMove, '#06b6d4');
          if (a) arrows.push(a);
        }
      }
    } else if (mode === 'quiz' && showQuizHint && quizPhase === 'move') {
      const a = sanToArrow(currentQuiz.bestMove, '#22c55e');
      if (a) arrows.push(a);
    } else if (mode === 'pgn') {
      if (opponentThreat?.from && opponentThreat?.to) {
        return [{ startSquare: opponentThreat.from, endSquare: opponentThreat.to, color: 'rgba(239, 68, 68, 0.92)' }];
      }
      if (pgnSubTab === 'analysis' && activeKeyMoment && keyMomentResult) {
        if (activeKeyMoment.from && activeKeyMoment.to) {
          arrows.push({
            startSquare: activeKeyMoment.from,
            endSquare: activeKeyMoment.to,
            color: 'rgba(239, 68, 68, 0.92)'
          });
        }
        if (activeKeyMoment.bestMove) {
          try {
            const tmp = new Chess(activeKeyMoment.fenBefore);
            const bm = tmp.move(activeKeyMoment.bestMove);
            if (bm) {
              arrows.push({
                startSquare: bm.from,
                endSquare: bm.to,
                color: 'rgba(34, 197, 94, 0.95)'
              });
            }
          } catch {}
        }
        return arrows.length > 0 ? arrows : EMPTY_ARROWS;
      }
      if (
        pgnSubTab === 'analysis' &&
        !isExploringAnalysis &&
        showBookArrows &&
        gameReview?.timeline?.[activeReviewPly]?.bookMoves?.length > 0
      ) {
        gameReview.timeline[activeReviewPly].bookMoves
          .slice(0, 4)
          .forEach((bmSan, idx) => {
            const a = sanToArrow(
              bmSan,
              THEORY_ARROW_COLORS[idx % THEORY_ARROW_COLORS.length]
            );
            if (a) arrows.push(a);
          });
      }
      if (showOwnGameArrow) {
        if (engineArrowFrom && engineArrowTo) {
          arrows.push({ startSquare: engineArrowFrom, endSquare: engineArrowTo, color: '#06b6d4' });
        } else if (pgnSubTab === 'blunders' && moveHistory.length === 0 && currentBlunderPuzzle?.bestMove) {
          const a = sanToArrow(currentBlunderPuzzle.bestMove, '#06b6d4');
          if (a) arrows.push(a);
        }
      }
    } else if (mode === 'book' && !bookPlayAlongMode && activeBookDiagram && bookMoveIdx < activeBookDiagram.moves.length) {
      const a = sanToArrow(activeBookDiagram.moves[bookMoveIdx], '#818cf8');
      if (a) arrows.push(a);
    }
    return arrows.length > 0 ? arrows : EMPTY_ARROWS;
  }, [
    freePlayMode,
    fen,
    mode,
    sparringAutoOpponent,
    isSparringStockfishTurn,
    sparringHintLevel,
    opponentThreat,
    activeKeyMoment,
    keyMomentResult,
    moveHistory.length,
    currentSparring,
    showQuizHint,
    quizPhase,
    currentQuiz,
    activeBookDiagram,
    bookMoveIdx,
    engineArrowFrom,
    engineArrowTo,
    showOwnGameArrow,
    showBookArrows,
    isExploringAnalysis,
    gameReview,
    activeReviewPly,
    pgnSubTab,
    currentBlunderPuzzle
  ]);

  const customSquareStyles = useMemo(() => {
    const styles = {};
    if (mode === 'quiz' && quizPhase === 'plan' && showPlanHint && currentQuiz) {
      const optColors = {
        a: 'rgba(59, 130, 246, 0.58)',
        b: 'rgba(249, 115, 22, 0.58)',
        c: 'rgba(168, 85, 247, 0.58)'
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
    if (
      mode === 'sparring' &&
      !freePlayMode &&
      !isSparringStockfishTurn &&
      sparringHintLevel === 1
    ) {
      let hintSq = engineArrowFrom;
      if (!hintSq && moveHistory.length === 0 && currentSparring?.hintMove) {
        try {
          const tmp = new Chess(fen);
          const hm = tmp.move(currentSparring.hintMove);
          if (hm) hintSq = hm.from;
        } catch {}
      }
      if (hintSq) {
        styles[hintSq] = {
          backgroundColor: 'rgba(250, 204, 21, 0.55)',
          boxShadow: 'inset 0 0 0 3px rgba(6, 182, 212, 0.95)'
        };
      }
    }
    if (selectedSquare) {
      styles[selectedSquare] = { backgroundColor: 'rgba(250, 204, 21, 0.48)' };
    }
    legalTargets.forEach(({ square, isCapture }) => {
      styles[square] = isCapture
        ? { background: 'radial-gradient(circle, rgba(220,38,38,0.72) 56%, transparent 60%)' }
        : { background: 'radial-gradient(circle, rgba(22,163,74,0.68) 24%, transparent 28%)' };
    });
    return styles;
  }, [mode, freePlayMode, isSparringStockfishTurn, sparringHintLevel, engineArrowFrom, moveHistory.length, currentSparring, fen, pgnSubTab, isExploringAnalysis, gameReview, activeReviewPly, quizPhase, showPlanHint, currentQuiz, candidateMode, candidateSquares, selectedSquare, legalTargets]);

  // Offline-Prinzipien-Diagnose für das Analysebrett unter „Eigene Partien“ (stabil pro Zug, kein Engine-Stottern!)
  const analysisPrinciples = useMemo(() => {
    if (mode !== 'pgn' || pgnSubTab !== 'analysis' || !gameReview?.timeline?.length) {
      return null;
    }
    const pt = gameReview.timeline[activeReviewPly];
    if (!pt || activeReviewPly <= 0 || pt.isBook) return null;
    try {
      const histToPly = gameReview.timeline
        .slice(1, activeReviewPly + 1)
        .map((item) => item.san);
      const engAdapter = {
        evalScore: pt.evalWhite || 0,
        mateIn: null,
        bestMove: pt.bestMove ? { san: pt.bestMove } : null,
        depth: gameReview.isDeep ? 10 : 2,
        engineName: gameReview.isDeep ? 'Stockfish' : 'Scan'
      };
      return analyzePositionPrinciples(fen, histToPly, engAdapter);
    } catch {
      return null;
    }
  }, [mode, pgnSubTab, gameReview, activeReviewPly, fen]);

  // Schlüsselmomente (Key Moments) aus der analysierten Partie extrahieren
  const keyMoments = useMemo(() => {
    if (!gameReview?.timeline?.length) return [];
    const userChar = (gameReview.userSide || scanSide) === 'black' ? 'b' : 'w';
    const userErrs = gameReview.timeline.filter(
      (pt) =>
        pt.ply > 0 &&
        pt.color === userChar &&
        (pt.classification === 'blunder' || pt.classification === 'mistake') &&
        pt.fenBefore
    );
    const pool =
      userErrs.length > 0
        ? userErrs
        : gameReview.timeline.filter(
            (pt) =>
              pt.ply > 0 &&
              (pt.classification === 'blunder' || pt.classification === 'mistake') &&
              pt.fenBefore
          );
    return [...pool].sort((a, b) => (b.drop || 0) - (a.drop || 0)).slice(0, 6);
  }, [gameReview, scanSide]);

  const handleStartKeyMoment = (km) => {
    if (!km?.fenBefore) return;
    setActiveKeyMoment(km);
    setKeyMomentResult(null);
    setActiveReviewPly(Math.max(0, km.ply - 1));
    setIsExploringAnalysis(false);
    loadBoardPosition(km.fenBefore, km.color === 'b' ? 'black' : 'white');
    setFeedback({
      type: 'info',
      text: `Schlüsselmoment Zug ${km.moveNum}: In deiner Partie hast du ${km.san} gespielt. Finde jetzt den besseren Zug!`
    });
  };

  const handleRevealKeyMoment = () => {
    if (!activeKeyMoment) return;
    setKeyMomentResult({
      solved: false,
      text: 'Vergleich auf dem Brett:'
    });
  };

  const handleCloseKeyMoment = () => {
    setActiveKeyMoment(null);
    setKeyMomentResult(null);
  };

  const handleLoadCustomFen = (fenStr, sideChoice) => {
    if (!fenStr) return 'Bitte füge einen gültigen FEN-String ein.';
    const testG = new Chess();
    try {
      testG.load(fenStr);
    } catch {
      return 'Ungültige FEN-Notation – bitte prüfe die Zeichenfolge.';
    }
    handleStartCustomSparring(testG.fen(), sideChoice, 'Eigene FEN-Stellung');
    return '';
  };

  const handleSaveBookNote = (chapterId, text) => {
    setBookNotes((prev) => ({ ...prev, [chapterId]: text }));
  };

  const handleStartSparringExam = () => {
    const pool = [...SPARRING_ENDGAMES].sort(() => Math.random() - 0.5).slice(0, 5);
    const ids = pool.map((s) => s.id);
    setCustomSparring(null);
    setSparringGroup('Alle');
    setSparringAutoOpponent(true);
    setSparringHintLevel(0);
    setSparringExam({ active: true, ids, index: 0, passed: 0 });
    setSelectedSparringId(ids[0]);
    setFeedback({ type: 'info', text: 'Endspiel-Prüfung gestartet (5 Stellungen ohne Tipp & Undo)!' });
  };

  const handleStopSparringExam = () => {
    setSparringExam(null);
    setFeedback({ type: 'info', text: 'Endspiel-Prüfung beendet.' });
  };

  const handleVizAnswer = (opt) => {
    setVizAnswered(opt.id);
    logTraining(1);
    setFeedback({
      type: opt.correct ? 'success' : 'error',
      text: opt.correct ? 'Stark im Kopf berechnet!' : 'Knapp daneben – sieh dir die Endstellung auf dem Brett an!'
    });
  };

  const handlePlayVizSequence = (vd) => {
    if (!vd) return;
    const g = new Chess(vd.fen);
    const played = [];
    for (const san of vd.sequence || []) {
      try {
        const res = g.move(san);
        if (res) played.push(res.san);
      } catch { break; }
    }
    setGame(g);
    setFen(g.fen());
    setFenHistory([vd.fen, g.fen()]);
    setMoveHistory(played);
    playMoveSound(false);
  };

  const handleStartMiniWoodpecker = () => {
    setQuizSubMode('plan');
    setEloFilter('Alle');
    setQuizFilter('Fällig (SRS)');
    setFeedback({ type: 'info', text: 'Fehler-Fokus aktiv: Zeigt deine fälligen & fehlerhaften Plan-Quizzes.' });
  };

  const handleToggleSurvival = () => {
    setSurvivalMode((on) => {
      const next = !on;
      if (next) {
        setSurvivalLives(3);
        setSurvivalStreak(0);
        setSurvivalOver(false);
        setBpAnswered(null);
      }
      return next;
    });
  };

  const handleRestartSurvival = () => {
    setSurvivalLives(3);
    setSurvivalStreak(0);
    setSurvivalOver(false);
    setBpAnswered(null);
    setBpIndex((i) => i + 1);
  };

  const handleLoadCustomSolitairePgn = (pgnText, sideChoice, startMoveNum = 10) => {
    if (!pgnText || !pgnText.trim()) return 'Bitte füge einen PGN-Text ein.';
    const g = new Chess();
    try { g.loadPgn(pgnText.trim()); } catch { return 'PGN konnte nicht gelesen werden.'; }
    const hist = g.history();
    if (hist.length < 6) return 'Partie ist zu kurz (mindestens 6 Halbzüge).';
    const startPly = Math.min(Math.max(0, (startMoveNum - 1) * 2), hist.length - 4);
    const replay = new Chess();
    for (let i = 0; i < startPly; i++) replay.move(hist[i]);
    const headers = g.header();
    const newGame = {
      id: `sol-custom-${Date.now()}`,
      title: `${headers.White || 'Weiß'} vs. ${headers.Black || 'Schwarz'} (Eigene PGN)`,
      subtitle: headers.Event || `Ab Zug ${Math.floor(startPly / 2) + 1}`,
      side: sideChoice === 'black' ? 'black' : 'white',
      startFen: replay.fen(),
      moves: hist.slice(startPly, startPly + 40),
      notes: {}
    };
    setCustomSolitaireGames((prev) => [newGame, ...prev]);
    setSelectedSolitaireId(newGame.id);
    return '';
  };

  const randomSquare = () => {
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    return `${files[Math.floor(Math.random() * 8)]}${Math.floor(Math.random() * 8) + 1}`;
  };

  const handleStartCoordSprint = () => {
    setCoordScore(0);
    setCoordTimeLeft(60);
    setCoordTarget(randomSquare());
    setCoordFeedback(null);
    setCoordActive(true);
    loadBoardPosition('8/8/8/8/8/8/8/8 w - - 0 1', boardOrientation);
  };

  const handleStopCoordSprint = () => {
    setCoordActive(false);
    setCoordFeedback(null);
  };

  const handleToggleBookBookmark = (diag) => {
    setBookBookmarks((prev) =>
      prev.some((b) => b.title === diag.title)
        ? prev.filter((b) => b.title !== diag.title)
        : [diag, ...prev].slice(0, 20)
    );
  };

  const handleCancelBatchScan = () => {
    batchCancelRef.current = true;
  };

  const makeGameSig = (rep) => {
    const firstMoves = (rep.timeline || []).slice(1, 5).map((p) => p.san).join(',');
    return `${rep.whiteName}|${rep.blackName}|${rep.result}|${rep.timeline?.length || 0}|${firstMoves}`;
  };

  const handleBatchScanFetchedGames = async (gamesList, useDeep = false) => {
    if (!Array.isArray(gamesList) || gamesList.length === 0) return;
    setScanError('');
    batchCancelRef.current = false;
    setBatchScanProgress({ current: 0, total: gamesList.length, isDeep: useDeep, plyText: '' });
    let lastReport = null;
    let scannedCount = 0;
    try {
      for (let i = 0; i < gamesList.length; i++) {
        if (batchCancelRef.current) break;
        setBatchScanProgress({ current: i + 1, total: gamesList.length, isDeep: useDeep, plyText: '' });
        const gm = gamesList[i];
        try {
          const rep = useDeep
            ? await analyzeOwnGameDeep(
                gm.pgn,
                gm.userSide || 'white',
                sfRef.current,
                (done, tot, phaseLabel) => {
                  setBatchScanProgress({
                    current: i + 1,
                    total: gamesList.length,
                    isDeep: true,
                    plyText: `${phaseLabel ? `${phaseLabel} ` : ''}${done}/${tot}`
                  });
                },
                4,
                () => batchCancelRef.current
              )
            : await analyzeOwnGame(gm.pgn, gm.userSide || 'white', 4);
          lastReport = rep;
          scannedCount++;
          const sig = makeGameSig(rep);
          setGameArchive((prev) => [rep, ...prev.filter((r) => makeGameSig(r) !== sig)].slice(0, 500));
          if (rep.blunders?.length > 0) {
            setBlunderPuzzles((prev) => {
              const seen = new Set(prev.map((p) => `${p.fen}|${p.blunderMove}`));
              const fresh = rep.blunders.filter((b) => !seen.has(`${b.fen}|${b.blunderMove}`));
              return [...fresh, ...prev];
            });
          }
        } catch {}
      }
      if (lastReport) {
        setGameReview(lastReport);
        logTraining(Math.min(5, scannedCount));
        setFeedback({
          type: 'success',
          text: batchCancelRef.current
            ? `Batch-Analyse gestoppt nach ${scannedCount} Partien (Ergebnisse gespeichert!).`
            : `10-Partien-Scan fertig (${useDeep ? 'Stockfish Tief' : 'Schnell'}): ${scannedCount} Partien ausgewertet & im Saison-Report + Dashboard aktualisiert!`
        });
      }
    } finally {
      batchCancelRef.current = false;
      setBatchScanProgress(null);
    }
  };

  const animateSanLineOnBoard = (startFen, sanMoves, labelPrefix) => {
    linePlayTimerRef.current.forEach((t) => clearTimeout(t));
    linePlayTimerRef.current = [];
    if (!startFen || !Array.isArray(sanMoves) || sanMoves.length === 0) return;

    setIsPlayingLine(true);
    setIsExploringAnalysis(true);
    setOpponentThreat(null);
    const replay = new Chess(startFen);
    loadBoardPosition(startFen, scanSide === 'black' ? 'black' : 'white');

    const played = [];
    sanMoves.slice(0, 5).forEach((san, idx) => {
      const timer = setTimeout(() => {
        try {
          const mv = replay.move(san);
          if (mv) {
            played.push(mv.san);
            setGame(new Chess(replay.fen()));
            setFen(replay.fen());
            setMoveHistory([...played]);
            playMoveSound(Boolean(mv.captured));
            setFeedback({ type: 'info', text: `${labelPrefix}: ${played.join(' ')}` });
          }
        } catch {}
        if (idx === Math.min(5, sanMoves.length) - 1) setIsPlayingLine(false);
      }, (idx + 1) * 750);
      linePlayTimerRef.current.push(timer);
    });
  };

  const handlePlayRefutationLine = async (pt) => {
    if (!pt || !pt.fen) return;
    let pv = pt.refutationPv || [];
    if (pv.length === 0 && sfRef.current) {
      setIsPlayingLine(true);
      try {
        const res = await sfRef.current.evaluateFenOnce(pt.fen, 10);
        sfRef.current.endBatchMode();
        pv = res?.pvSans || (res?.bestMove?.san ? [res.bestMove.san] : []);
      } catch { sfRef.current.endBatchMode(); }
    }
    if (pv.length === 0) {
      setIsPlayingLine(false);
      setFeedback({ type: 'info', text: 'Keine erzwungene Widerlegungsvariante gefunden.' });
      return;
    }
    animateSanLineOnBoard(pt.fen, pv, `Widerlegung nach ${pt.san}`);
  };

  const handlePlayBestLine = async (pt) => {
    if (!pt || !pt.fenBefore) return;
    let pv = pt.bestLinePv || [];
    if (pv.length <= 1 && sfRef.current) {
      setIsPlayingLine(true);
      try {
        const res = await sfRef.current.evaluateFenOnce(pt.fenBefore, 10);
        sfRef.current.endBatchMode();
        pv = res?.pvSans || (pt.bestMove ? [pt.bestMove] : []);
      } catch { sfRef.current.endBatchMode(); }
    }
    if (pv.length === 0 && pt.bestMove) pv = [pt.bestMove];
    animateSanLineOnBoard(pt.fenBefore, pv, `Bessere Fortsetzung (${pt.bestMove || pv[0]})`);
  };

  const handleCheckOpponentThreat = async () => {
    if (!sfRef.current || !fen) return;
    setIsCheckingThreat(true);
    try {
      const threat = await sfRef.current.evaluateThreat(fen, 9);
      if (threat) {
        setOpponentThreat(threat);
        setFeedback({ type: 'warning', text: `Gegner-Drohung: ${threat.san} (${(threat.pvSans || [threat.san]).slice(0, 4).join(' ')})` });
      } else {
        setOpponentThreat(null);
        setFeedback({ type: 'info', text: 'Kein Nullzug-Check möglich (König steht bereits im Schach oder Partie beendet).' });
      }
    } finally {
      setIsCheckingThreat(false);
    }
  };

  const handleSaveOpeningGap = (review, gapPly) => {
    const pt = review?.timeline?.[gapPly];
    const res = saveOpeningGapToCustomDrill({
      timeline: review?.timeline || [],
      gapPly,
      userSide: review?.userSide || 'white',
      openingName: review?.opening?.name || 'Eigene Partie',
      recommendedReply: pt?.bestMove || null
    });
    setGapSaveNotice(res.msg);
    if (res.ok) logTraining(1);
  };

  const applyCoachTourStep = (idx) => {
    const moments = gameReview?.coachMoments || [];
    if (idx < 0 || idx >= moments.length) return;
    const mom = moments[idx];
    const pt = gameReview?.timeline?.[mom.ply];
    if (!pt) return;
    setCoachTourIndex(idx);
    setOpponentThreat(null);
    if (mom.activeSolve && pt.bestMove && pt.bestMove !== pt.san) {
      setActiveKeyMoment(pt);
      setKeyMomentResult(null);
      setActiveReviewPly(pt.ply);
      setIsExploringAnalysis(false);
      loadBoardPosition(pt.fenBefore, scanSide === 'black' ? 'black' : 'white');
      setFeedback({ type: 'info', text: `Coach-Tour ${idx + 1}/${moments.length} (${mom.label}): Finde einen besseren Zug als ${pt.san}!` });
    } else {
      jumpToReviewPly(pt.ply);
      setFeedback({ type: 'success', text: `Coach-Tour ${idx + 1}/${moments.length} (${mom.label}): Zug ${pt.moveNum} (${pt.san}).` });
    }
  };

  // --- v11 MASTER HANDLERS ---
  const handleEvalAnswer = (drill, choiceId) => {
    setEvalAnswered(choiceId);
    logTraining(1);
    const ok = drill.answer === choiceId;
    setFeedback({
      type: ok ? 'success' : 'error',
      text: ok ? `Exakt eingeschätzt (${drill.trueEval})!` : `Die objektive Bewertung ist ${drill.trueEval}.`
    });
  };

  const handleLoadLichessDaily = async () => {
    setLichessErr('');
    setLichessLoading(true);
    try {
      const puz = await fetchLichessDailyPuzzle();
      setLichessPuzzle(puz);
      setQuizSubMode('plan');
      loadBoardPosition(puz.fen, puz.side);
      setFeedback({ type: 'info', text: `Lichess-Tagespuzzle (${puz.rating} Elo) geladen – ziehe auf dem Brett!` });
    } catch (err) {
      setLichessErr(err.message || 'Fehler beim Laden.');
    } finally {
      setLichessLoading(false);
    }
  };

  const handlePawnBlitzAnswer = (ans) => {
    const cur = PAWN_BLITZ_DRILLS[pawnBlitzIndex % PAWN_BLITZ_DRILLS.length];
    if (!cur) return;
    setPawnBlitzAnswered(ans);
    const ok = ans === cur.answer;
    logTraining(1);
    setPawnBlitzScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    setFeedback({ type: ok ? 'success' : 'error', text: ok ? 'Blitzschnell richtig berechnet!' : 'Knapp daneben – sieh dir die Begründung an!' });
  };

  const loadNextTacticScanChallenge = () => {
    const pool = [...STRATEGY_QUIZZES, ...BLUNDER_PREVENTER_DRILLS];
    for (let tries = 0; tries < 25; tries++) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (!pick?.fen) continue;
      try {
        const g = new Chess(pick.fen);
        const legals = g.moves({ verbose: true });
        const checks = [...new Set(legals.filter((m) => m.san.includes('+')).map((m) => m.to))];
        const captures = [...new Set(legals.filter((m) => m.captured && m.captured !== 'p').map((m) => m.to))];
        if (checks.length > 0 && (Math.random() < 0.55 || captures.length === 0)) {
          setTacticScanTarget({
            fen: pick.fen,
            targets: checks,
            prompt: `Tippe ein Feld an, auf dem ${g.turn() === 'w' ? 'Weiß' : 'Schwarz'} sofort SCHACH geben kann!`
          });
          loadBoardPosition(pick.fen, g.turn() === 'b' ? 'black' : 'white');
          return;
        }
        if (captures.length > 0) {
          setTacticScanTarget({
            fen: pick.fen,
            targets: captures,
            prompt: `Tippe eine gegnerische Figur (kein Bauer) an, die ${g.turn() === 'w' ? 'Weiß' : 'Schwarz'} sofort SCHLAGEN kann!`
          });
          loadBoardPosition(pick.fen, g.turn() === 'b' ? 'black' : 'white');
          return;
        }
      } catch {}
    }
  };

  const handleStartTacticScan = () => {
    setTacticScanScore(0);
    setTacticScanTimeLeft(60);
    setTacticScanFeedback(null);
    setTacticScanActive(true);
    loadNextTacticScanChallenge();
  };

  const handleCopyFen = () => {
    try {
      navigator.clipboard?.writeText(fen);
      setFenCopied(true);
      setTimeout(() => setFenCopied(false), 1400);
    } catch {}
  };

  // Wischgesten (Swipe Links/Rechts) auf dem Brett im Buch-Reiter & Analysebrett
  const handleBoardTouchStart = (e) => {
    if (mode !== 'book' && !(mode === 'pgn' && pgnSubTab === 'analysis')) return;
    const t = e.touches?.[0];
    if (t) boardTouchStartRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  };

  const handleBoardTouchEnd = (e) => {
    const start = boardTouchStartRef.current;
    boardTouchStartRef.current = null;
    if (!start) return;
    const t = e.changedTouches?.[0];
    if (!t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const dt = Date.now() - start.time;
    if (dt > 500 || Math.abs(dx) < 55 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
    const step = dx < 0 ? 1 : -1; // Links wischen -> nächster Zug, Rechts wischen -> Zug zurück
    if (mode === 'book' && activeBookDiagram) {
      jumpToBookMove(activeBookDiagram, bookMoveIdx + step);
    } else if (mode === 'pgn' && pgnSubTab === 'analysis' && gameReview?.timeline?.length) {
      jumpToReviewPly((activeReviewPly || 0) + step);
    }
  };

  const whiteBarPercent = useMemo(() => {
    const val = Number(engineEval?.numericEval || 0);
    const clamped = Math.max(-8, Math.min(8, val));
    return Math.round(((clamped + 8) / 16) * 100);
  }, [engineEval]);

  const themeObj = getBoardTheme(boardTheme);

  const boardHandlersRef = useRef({ onSquareClick: null, onPieceDrop: null });
  boardHandlersRef.current.onSquareClick = handleSquareClick;
  boardHandlersRef.current.onPieceDrop = handlePieceDrop;

  const stableSquareClick = useMemo(
    () => (args) => boardHandlersRef.current.onSquareClick?.(args),
    []
  );
  const stablePieceDrop = useMemo(
    () => (args) => boardHandlersRef.current.onPieceDrop?.(args),
    []
  );

  const strategyBoardOptions = useMemo(
    () => ({
      position: fen,
      boardOrientation,
      arrows: boardArrows,
      squareStyles: customSquareStyles,
      lightSquareStyle: themeObj.lightSquareStyle,
      darkSquareStyle: themeObj.darkSquareStyle,
      onSquareClick: stableSquareClick,
      onPieceDrop: stablePieceDrop,
      animationDurationInMs: 150
    }),
    [fen, boardOrientation, boardArrows, customSquareStyles, themeObj, stableSquareClick, stablePieceDrop]
  );
  const formatTime = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  const perfElo = solMaxPoints === 0 ? '—' : Math.round(1300 + (solPoints / solMaxPoints) * 950);

  const showTopLinesBar =
    freePlayMode || (mode === 'pgn' && (pgnSubTab === 'analysis' || pgnSubTab === 'blunders'));

  return (
    <div className="min-h-screen salon-bg text-stone-100 flex flex-col pb-16 md:pb-0">
      {/* KOMPAKTER STICKY HEADER (Gesamt-App: Eröffnungen + Strategie + Endspiel) */}
      <header className="sticky top-0 z-40 border-b border-amber-900/25 bg-[#110e0b]/96 px-3 sm:px-4 py-2.5 shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-sm sm:text-base tracking-tight text-amber-50">
                SchachMaster • Pro Salon
              </h1>
              <p className="text-[11px] text-stone-400 hidden sm:block">
                Eröffnungen (32 Repertoires) • Strategie • Endspiel-Sparring • Game Review
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 max-w-full">
            <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
              {[
                { id: 'dashboard', label: 'Ich', icon: User, activeCls: 'bg-amber-500 text-stone-950' },
                { id: 'openings', label: 'Eröffnungen', icon: Compass, activeCls: 'bg-sky-400 text-stone-950', prefetch: true },
                { id: 'sparring', label: 'Sparring', icon: Swords, activeCls: 'bg-emerald-600 text-white' },
                { id: 'quiz', label: 'Quiz', icon: Brain, activeCls: 'bg-amber-500 text-stone-950' },
                { id: 'drills', label: 'Drills', icon: Zap, activeCls: 'bg-rose-600 text-white' },
                { id: 'pgn', label: 'Partien', icon: Search, activeCls: 'bg-cyan-600 text-white' },
                { id: 'book', label: 'Buch', icon: BookOpen, activeCls: 'bg-indigo-600 text-white' }
              ].map((nav) => {
                const Icon = nav.icon;
                return (
                  <button
                    key={nav.id}
                    onMouseEnter={nav.prefetch ? () => import('./openings/OpeningsWorkspace') : undefined}
                    onClick={() => handleSwitchMode(nav.id)}
                    className={`salon-btn shrink-0 px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition cursor-pointer ${
                      mode === nav.id
                        ? `${nav.activeCls} shadow`
                        : 'bg-stone-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{nav.label}</span>
                  </button>
                );
              })}
            </div>

            {isOffline ? (
              <span className="hidden xl:inline-flex shrink-0 items-center gap-1 px-2 py-1 rounded-lg bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                Offline
              </span>
            ) : swReady ? (
              <span
                className="hidden xl:inline-flex shrink-0 items-center gap-1 px-2 py-1 rounded-lg bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 text-[10px] font-bold"
                title="Alle App-Dateien im Offline-Cache gespeichert"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Offline bereit
              </span>
            ) : null}

            {installPromptEvent && (
              <button
                onClick={handleInstallPwa}
                title="Als Offline-App installieren"
                className="shrink-0 p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold cursor-pointer"
              >
                <Download className="w-4 h-4" />
              </button>
            )}

            {/* Globales Brett-Design (5 Themes für beide Bereiche) */}
            <div className="relative shrink-0" ref={themeMenuRef}>
              <button
                onClick={() => setThemeMenuOpen((o) => !o)}
                title={`Brett-Design: ${themeObj.name}`}
                className="salon-btn px-2 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 border border-amber-900/40 text-amber-300 flex items-center gap-1.5 cursor-pointer"
              >
                <span className="grid grid-cols-2 w-3.5 h-3.5 rounded-[3px] overflow-hidden ring-1 ring-amber-200/30">
                  <span style={{ backgroundColor: themeObj.lightColor }} />
                  <span style={{ backgroundColor: themeObj.darkColor }} />
                  <span style={{ backgroundColor: themeObj.darkColor }} />
                  <span style={{ backgroundColor: themeObj.lightColor }} />
                </span>
                <Palette className="w-3.5 h-3.5 hidden sm:block" />
              </button>

              {themeMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 salon-panel border border-amber-900/40 rounded-2xl p-2 z-50 space-y-1">
                  <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300/80 flex items-center gap-1.5">
                    <Palette className="w-3 h-3" />
                    <span>Brett-Design wählen</span>
                  </div>
                  {BOARD_THEME_LIST.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setBoardTheme(t.id);
                        setThemeMenuOpen(false);
                      }}
                      className={`w-full px-2.5 py-2 rounded-xl text-left flex items-center gap-2.5 transition cursor-pointer ${
                        boardTheme === t.id
                          ? 'bg-amber-500/20 border border-amber-400/50 text-amber-100'
                          : 'hover:bg-stone-800/80 border border-transparent text-stone-300'
                      }`}
                    >
                      <span className="grid grid-cols-2 w-6 h-6 rounded-md overflow-hidden ring-1 ring-amber-200/30 shrink-0 shadow-sm">
                        <span style={{ backgroundColor: t.lightColor }} />
                        <span style={{ backgroundColor: t.darkColor }} />
                        <span style={{ backgroundColor: t.darkColor }} />
                        <span style={{ backgroundColor: t.lightColor }} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold leading-tight">{t.name}</div>
                        <div className="text-[10px] text-stone-400 truncate">{t.subtitle}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* HAUPTBEREICH: Entweder gekapselte Eröffnungs-App (Lazy) ODER Strategie & Endspiel */}
      {isOpeningsMode ? (
        <Suspense
          fallback={
            <div className="flex-1 flex items-center justify-center p-10 text-stone-400 text-sm font-bold">
              Lade Eröffnungs-Masterclass (32 Repertoires &amp; Atlas)…
            </div>
          }
        >
          <OpeningsWorkspace
            boardThemeId={boardTheme}
            isOffline={isOffline}
            launchRequest={openingsLaunchRequest}
            onLaunchConsumed={() => setOpeningsLaunchRequest(null)}
            onStartSparringFromPosition={handleStartCustomSparring}
          />
        </Suspense>
      ) : (
      <main
        className={`flex-1 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 ${
          mode === 'book'
            ? 'p-2.5 sm:p-4 gap-3 lg:gap-4 items-start'
            : 'p-3 sm:p-4 gap-5'
        }`}
      >
        {/* LINKE SPALTE: HOLZ-BRETT & MULTI-PV ENGINE (im Buch-Reiter kompakt & sticky, damit Text direkt darunter/daneben mitläuft!) */}
        <div
          className={
            mode === 'book'
              ? 'lg:col-span-5 flex flex-col gap-2 sticky top-[52px] sm:top-[58px] lg:top-[66px] z-20 bg-[#0e0b09]/98 lg:bg-transparent pt-1 pb-2 lg:py-0 -mx-2.5 px-2.5 sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0 border-b border-amber-900/30 lg:border-b-0 shadow-[0_8px_20px_rgba(0,0,0,0.55)] lg:shadow-none'
              : 'lg:col-span-6 flex flex-col gap-3'
          }
        >
          {mode !== 'book' && (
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
                              text: 'Selbst ziehen aktiv: Ziehe frei für Weiß & Schwarz – oben siehst du die Top-3-Züge & den türkisen Engine-Pfeil.'
                            }
                          : null
                      );
                      return next;
                    });
                  }}
                  className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 transition border ${
                    freePlayMode
                      ? 'bg-cyan-500 text-stone-950 border-cyan-300 shadow-[0_0_16px_rgba(6,182,212,0.35)]'
                      : 'bg-stone-800/90 text-stone-200 border-stone-700 hover:bg-stone-700'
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

            {/* TOP-3 ENGINE KANDIDATEN (MULTI-PV) im Analysebrett & Selbst ziehen! */}
            {showTopLinesBar && engineEval?.topLines?.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] font-mono">
                <span className="text-stone-400 font-sans font-semibold mr-1">
                  Top 3:
                </span>
                {engineEval.topLines.map((line) => (
                  <span
                    key={line.rank}
                    className={`px-2 py-0.5 rounded-md border ${
                      line.rank === 1
                        ? 'bg-cyan-950/60 border-cyan-500/50 text-cyan-200 font-bold'
                        : 'bg-stone-900 border-stone-700 text-stone-300'
                    }`}
                  >
                    {line.rank}. {line.san} ({line.evalText})
                  </span>
                ))}
              </div>
            )}
          </div>

          )}

          {/* BLUNDER-WÄCHTER */}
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

          {/* HOLZ-SCHACHBRETT */}
          <div
            onTouchStart={handleBoardTouchStart}
            onTouchEnd={handleBoardTouchEnd}
            className={`w-full mx-auto wood-board-outer ${
              mode === 'book'
                ? bookCompactBoard
                  ? 'max-w-[268px] sm:max-w-[320px] lg:max-w-[440px] !p-1.5 sm:!p-2'
                  : 'max-w-[460px] !p-2'
                : 'max-w-[552px]'
            }`}
            style={themeObj.frameStyle}
          >
            <div className="wood-board-inner">
              <Chessboard options={strategyBoardOptions} />
            </div>
          </div>

          {/* BUCH-REITER: Ultrakompakte Nachspiel-Steuerung direkt unter dem Brett */}
          {mode === 'book' && (
            <div className="w-full max-w-[440px] mx-auto flex flex-wrap items-center justify-between gap-1.5 bg-stone-950/90 border border-stone-800 rounded-xl px-2 py-1.5 text-xs">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => activeBookDiagram && jumpToBookMove(activeBookDiagram, 0)}
                  disabled={!activeBookDiagram || bookMoveIdx <= 0}
                  className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-35 text-stone-200 cursor-pointer"
                  title="Zum Anfang"
                >
                  <ChevronsLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    activeBookDiagram && jumpToBookMove(activeBookDiagram, bookMoveIdx - 1)
                  }
                  disabled={!activeBookDiagram || bookMoveIdx <= 0}
                  className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-35 text-stone-200 cursor-pointer"
                  title="Zug zurück"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (!activeBookDiagram) return;
                    if (bookMoveIdx >= activeBookDiagram.moves.length) {
                      jumpToBookMove(activeBookDiagram, 0, true);
                      setBookAutoPlay(true);
                    } else {
                      setBookAutoPlay((p) => !p);
                    }
                  }}
                  disabled={!activeBookDiagram}
                  className={`px-2.5 py-1.5 rounded-lg font-bold flex items-center gap-1 cursor-pointer disabled:opacity-35 ${
                    bookAutoPlay
                      ? 'bg-amber-500 text-stone-950'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  }`}
                  title={bookAutoPlay ? 'Pause' : 'Züge abspielen'}
                >
                  {bookAutoPlay ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  <span className="font-mono text-[11px]">
                    {bookMoveIdx}/{activeBookDiagram?.moves?.length || 0}
                  </span>
                </button>
                <button
                  onClick={() =>
                    activeBookDiagram && jumpToBookMove(activeBookDiagram, bookMoveIdx + 1)
                  }
                  disabled={
                    !activeBookDiagram ||
                    bookMoveIdx >= (activeBookDiagram?.moves?.length || 0)
                  }
                  className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-35 text-white cursor-pointer"
                  title="Nächster Zug"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    activeBookDiagram &&
                    jumpToBookMove(activeBookDiagram, activeBookDiagram.moves.length)
                  }
                  disabled={
                    !activeBookDiagram ||
                    bookMoveIdx >= (activeBookDiagram?.moves?.length || 0)
                  }
                  className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-35 text-stone-200 cursor-pointer"
                  title="Zum Ende"
                >
                  <ChevronsRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setBoardOrientation((o) => (o === 'white' ? 'black' : 'white'))}
                  className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 cursor-pointer"
                  title="Brett drehen"
                >
                  <FlipVertical className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setBookCompactBoard((c) => !c)}
                  className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-300 cursor-pointer lg:hidden"
                  title={bookCompactBoard ? 'Brett vergrößern' : 'Brett kompakt'}
                >
                  {bookCompactBoard ? (
                    <Maximize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Minimize2 className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  onClick={() => setFreePlayMode((f) => !f)}
                  className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer border ${
                    freePlayMode
                      ? 'bg-cyan-500 text-stone-950 border-cyan-300'
                      : 'bg-stone-800 text-stone-300 border-stone-700'
                  }`}
                  title="Frei ziehen mit Stockfish"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{freePlayMode ? 'Frei: AN' : 'Frei'}</span>
                </button>
              </div>
            </div>
          )}

          {/* ZUGLISTE (nur außerhalb des kompakten Buch-Modus) */}
          {mode !== 'book' && moveHistory.length > 0 && (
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

          {/* STEUERUNGSBUTTONS (Standard-Reiter) */}
          {mode !== 'book' && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => {
                if (mode === 'sparring') {
                  loadBoardPosition(currentSparring.fen, currentSparring.side);
                  setUserMovesCount(0);
                  setSmartWinStreak(0);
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
                } else {
                  loadBoardPosition(new Chess().fen(), 'white');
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

            {!freePlayMode && mode === 'sparring' && fenHistory.length > 1 && (
              <button
                onClick={handleUndoSparring}
                className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-medium flex items-center gap-1.5"
              >
                <Undo2 className="w-4 h-4" />
                Zug zurück
              </button>
            )}

            {!freePlayMode &&
              mode === 'pgn' &&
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

            {!freePlayMode &&
              mode === 'pgn' &&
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
              onClick={() => setBoardOrientation((o) => (o === 'white' ? 'black' : 'white'))}
              className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-medium flex items-center gap-1.5"
            >
              <FlipVertical className="w-4 h-4" />
              Drehen
            </button>

            {!freePlayMode && mode === 'sparring' && !sparringExam?.active && (
              <button
                onClick={() => setSparringHintLevel((lvl) => (lvl + 1) % 3)}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                  sparringHintLevel === 2
                    ? 'bg-cyan-500 text-stone-950 border-cyan-400 shadow'
                    : sparringHintLevel === 1
                    ? 'bg-amber-500 text-stone-950 border-amber-300 shadow'
                    : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border-cyan-500/40'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                {sparringHintLevel === 0
                  ? 'Tipp 1 (Figur)'
                  : sparringHintLevel === 1
                  ? 'Tipp 2 (Pfeil)'
                  : 'Tipp: AUS'}
              </button>
            )}

            <button
              onClick={handleCopyFen}
              className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
              title="Aktuelle Stellung als FEN in die Zwischenablage kopieren"
            >
              {fenCopied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">FEN kopiert</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-stone-400" />
                  <span>FEN</span>
                </>
              )}
            </button>
          </div>

          )}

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

        {/* RECHTE SPALTE: MODULARE PANELS */}
        <div
          className={
            mode === 'book'
              ? 'lg:col-span-7 flex flex-col gap-3'
              : 'lg:col-span-6 flex flex-col gap-4'
          }
        >
          {mode === 'dashboard' && (
            <DashboardPanel
              sparringDoneCount={sparringDone.length}
              sparringTotal={SPARRING_ENDGAMES.length}
              dueQuizCount={dueQuizCount}
              masteredQuizCount={masteredQuizCount}
              quizTotal={STRATEGY_QUIZZES.length}
              woodpecker={woodpecker}
              bpScore={bpScore}
              survivalBest={survivalBest}
              blunderPuzzles={blunderPuzzles}
              gameArchive={gameArchive}
              openingStats={openingStats}
              activityLog={activityLog}
              goalPlan={goalPlan}
              onSaveGoalPlan={setGoalPlan}
              onOpenBlunderPuzzle={(bp) => {
                setSelectedBlunderId(bp.id);
                setPgnSubTab('blunders');
                handleSwitchMode('pgn');
              }}
              onNavigate={(target) => handleSwitchMode(target)}
              onOpenOpeningPack={handleOpenOpeningPack}
              onOpenOpeningDrills={handleOpenOpeningDrills}
              onExportBackup={handleExportBackup}
              onImportBackup={handleImportBackup}
              backupStatus={backupStatus}
            />
          )}

          {mode === 'sparring' && (
            <SparringPanel
              sparringGroup={sparringGroup}
              setSparringGroup={setSparringGroup}
              sparringAutoOpponent={sparringAutoOpponent}
              setSparringAutoOpponent={setSparringAutoOpponent}
              sparringDifficulty={sparringDifficulty}
              setSparringDifficulty={setSparringDifficulty}
              filteredSparrings={filteredSparrings}
              currentSparring={currentSparring}
              setSelectedSparringId={(id) => {
                setCustomSparring(null);
                setSelectedSparringId(id);
              }}
              customSparring={customSparring}
              onClearCustomSparring={() => setCustomSparring(null)}
              sparringDone={sparringDone}
              userMovesCount={userMovesCount}
              game={game}
              fen={fen}
              engineEval={engineEval}
              sparringHintLevel={sparringHintLevel}
              syzygyResult={syzygyResult}
              onLoadCustomFen={handleLoadCustomFen}
              onOpenBoardEditor={() => setBoardEditorOpen(true)}
              sparringClockPreset={sparringClockPreset}
              setSparringClockPreset={setSparringClockPreset}
              clockWhiteSec={clockWhiteSec}
              clockBlackSec={clockBlackSec}
              sparringExam={sparringExam}
              onStartSparringExam={handleStartSparringExam}
              onStopSparringExam={handleStopSparringExam}
              ownGameEndgames={ownGameEndgames}
              onStartOwnGameSparring={(eg) => handleStartCustomSparring(eg.fen, eg.side, `${eg.title} (${eg.subtitle})`)}
              sparringMedals={sparringMedals}
              sparringPrecision={sparringPrecision}
              moveHistory={moveHistory}
              smartWinReady={
                currentSparring.goalType === 'win' &&
                smartWinStreak >= 2 &&
                !sparringDone.includes(currentSparring.id)
              }
              onAcceptSmartWin={() =>
                markSparringSolved(
                  `Technisch gewonnen (${engineEval?.evalText})! Aufgabe als gemeistert gespeichert.`
                )
              }
            />
          )}

          {mode === 'quiz' && (
            <QuizPanel
              woodpecker={woodpecker}
              wpElapsedSec={wpElapsedSec}
              totalQuizCount={STRATEGY_QUIZZES.length}
              startWoodpeckerCycle={startWoodpeckerCycle}
              formatTime={formatTime}
              eloFilter={eloFilter}
              setEloFilter={setEloFilter}
              quizFilter={quizFilter}
              setQuizFilter={setQuizFilter}
              quizStreak={quizStreak}
              filteredQuizzes={filteredQuizzes}
              currentQuiz={currentQuiz}
              setSelectedQuizId={setSelectedQuizId}
              quizSrs={quizSrs}
              isQuizDue={isQuizDue}
              quizPhase={quizPhase}
              showPlanHint={showPlanHint}
              setShowPlanHint={setShowPlanHint}
              chosenOptionId={chosenOptionId}
              handleQuizOptionClick={handleQuizOptionClick}
              setShowQuizHint={setShowQuizHint}
              onOpenOpeningPack={handleOpenOpeningPack}
              quizSubMode={quizSubMode}
              setQuizSubMode={setQuizSubMode}
              candidateMode={candidateMode}
              setCandidateMode={setCandidateMode}
              candidateSquares={candidateSquares}
              onClearCandidates={() => setCandidateSquares([])}
              vizDrills={VISUALIZATION_DRILLS}
              vizIndex={vizIndex}
              setVizIndex={setVizIndex}
              vizAnswered={vizAnswered}
              onVizAnswer={handleVizAnswer}
              onPlayVizSequence={handlePlayVizSequence}
              onStartMiniWoodpecker={handleStartMiniWoodpecker}
              evalDrills={EVAL_ESTIMATOR_DRILLS}
              evalIndex={evalIndex}
              setEvalIndex={setEvalIndex}
              evalAnswered={evalAnswered}
              onEvalAnswer={handleEvalAnswer}
              woodpeckerHistory={woodpeckerHistory}
              lichessPuzzle={lichessPuzzle}
              lichessLoading={lichessLoading}
              lichessErr={lichessErr}
              onLoadLichessDaily={handleLoadLichessDaily}
              onCloseLichessDaily={() => setLichessPuzzle(null)}
            />
          )}

          {mode === 'drills' && (
            <DrillsPanel
              drillSubMode={drillSubMode}
              setDrillSubMode={setDrillSubMode}
              bpIndex={bpIndex}
              setBpIndex={setBpIndex}
              bpTotal={activeBpPool.length}
              bpSource={bpSource}
              setBpSource={(src) => { setBpSource(src); setBpIndex(0); setBpAnswered(null); }}
              ownBpCount={ownGameBpDrills.length}
              currentBp={currentBp}
              bpAnswered={bpAnswered}
              onBpAnswer={(optKey) => {
                const isSafe = currentBp.safeOption === optKey;
                setBpAnswered(optKey);
                logTraining(1);
                setBpScore((s) => ({ right: s.right + (isSafe ? 1 : 0), total: s.total + 1 }));
                if (survivalMode) {
                  if (isSafe) {
                    setSurvivalStreak((s) => {
                      const next = s + 1;
                      if (next > survivalBest) {
                        setSurvivalBest(next);
                        try { localStorage.setItem(LS_SURVIVAL_BEST, String(next)); } catch {}
                      }
                      return next;
                    });
                  } else {
                    setSurvivalLives((l) => {
                      const next = l - 1;
                      if (next <= 0) setSurvivalOver(true);
                      return Math.max(0, next);
                    });
                  }
                }
              }}
              bpScore={bpScore}
              bpTimerOn={bpTimerOn}
              setBpTimerOn={(fn) => {
                setBpTimerOn(fn);
                setBpTimeLeft(15);
              }}
              bpTimeLeft={bpTimeLeft}
              survivalMode={survivalMode}
              survivalLives={survivalLives}
              survivalStreak={survivalStreak}
              survivalBest={survivalBest}
              survivalOver={survivalOver}
              onToggleSurvival={handleToggleSurvival}
              onRestartSurvival={handleRestartSurvival}
              solitaireGames={allSolitaireGames}
              onLoadCustomSolitairePgn={handleLoadCustomSolitairePgn}
              coordActive={coordActive}
              coordTimeLeft={coordTimeLeft}
              coordTarget={coordTarget}
              coordScore={coordScore}
              coordBest={coordBest}
              coordFeedback={coordFeedback}
              onStartCoordSprint={handleStartCoordSprint}
              onStopCoordSprint={handleStopCoordSprint}
              solitaireBestMap={solitaireBestMap}
              tacticScanActive={tacticScanActive}
              tacticScanTimeLeft={tacticScanTimeLeft}
              tacticScanPrompt={tacticScanTarget?.prompt || ''}
              tacticScanScore={tacticScanScore}
              tacticScanFeedback={tacticScanFeedback}
              onStartTacticScan={handleStartTacticScan}
              onStopTacticScan={() => setTacticScanActive(false)}
              onSkipTacticScan={loadNextTacticScanChallenge}
              pawnBlitzDrills={PAWN_BLITZ_DRILLS}
              pawnBlitzIndex={pawnBlitzIndex}
              setPawnBlitzIndex={setPawnBlitzIndex}
              pawnBlitzAnswered={pawnBlitzAnswered}
              pawnBlitzTimeLeft={pawnBlitzTimeLeft}
              pawnBlitzScore={pawnBlitzScore}
              onPawnBlitzAnswer={handlePawnBlitzAnswer}
              currentSolitaire={currentSolitaire}
              setSelectedSolitaireId={setSelectedSolitaireId}
              solPoints={solPoints}
              solMaxPoints={solMaxPoints}
              perfElo={perfElo}
              solStep={solStep}
              onShowSolitaireMove={() => {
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
                  setFeedback({ type: 'info', text: `Meisterzug war ${mv.san}.` });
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
            />
          )}

          {mode === 'pgn' && (
            <OwnGamesPanel
              pgnSubTab={pgnSubTab}
              setPgnSubTab={setPgnSubTab}
              fetchPlatform={fetchPlatform}
              setFetchPlatform={setFetchPlatform}
              fetchUsername={fetchUsername}
              setFetchUsername={setFetchUsername}
              fetchedGames={fetchedGames}
              isFetchingGames={isFetchingGames}
              fetchError={fetchError}
              onFetchGames={handleFetchGames}
              onBatchScanFetchedGames={handleBatchScanFetchedGames}
              onCancelBatchScan={handleCancelBatchScan}
              batchScanProgress={batchScanProgress}
              onOpenBookChapter={(chId) => {
                setSelectedChapterId(chId);
                handleSwitchMode('book');
              }}
              onOpenSparringGroup={(grp) => {
                setSparringGroup(grp);
                handleSwitchMode('sparring');
              }}
              onSparFromAnalysisPos={(title) =>
                handleStartCustomSparring(fen, scanSide === 'black' ? 'black' : 'white', title)
              }
              onPlayRefutationLine={handlePlayRefutationLine}
              onPlayBestLine={handlePlayBestLine}
              isPlayingLine={isPlayingLine}
              opponentThreat={opponentThreat}
              isCheckingThreat={isCheckingThreat}
              onCheckOpponentThreat={handleCheckOpponentThreat}
              onClearOpponentThreat={() => setOpponentThreat(null)}
              onSaveOpeningGap={handleSaveOpeningGap}
              gapSaveNotice={gapSaveNotice}
              coachTourIndex={coachTourIndex}
              onStartCoachTour={(idx) => applyCoachTourStep(idx)}
              onStepCoachTour={(idx) => applyCoachTourStep(idx)}
              onCloseCoachTour={() => {
                setCoachTourIndex(null);
                setActiveKeyMoment(null);
                setKeyMomentResult(null);
              }}
              onSelectFetchedGame={(g) => {
                setScanPgnInput(g.pgn);
                setScanSide(g.userSide);
                setFeedback({
                  type: 'info',
                  text: `Partie geladen: ${g.white} vs. ${g.black}. Klicke jetzt auf „Mit Stockfish tief analysieren“ oder „Sofort-Scan“!`
                });
              }}
              scanSide={scanSide}
              setScanSide={setScanSide}
              scanPgnInput={scanPgnInput}
              setScanPgnInput={setScanPgnInput}
              scanError={scanError}
              onFastScan={handleFastScan}
              onDeepScan={handleDeepScan}
              onCancelDeepScan={handleCancelDeepScan}
              deepScanProgress={deepScanProgress}
              gameReview={gameReview}
              gameArchive={gameArchive}
              onLoadArchivedReview={async (arch) => {
                const enriched = await enrichLegacyGameReview(arch);
                setGameReview(enriched);
                setScanSide(enriched.userSide || 'white');
                setActiveReviewPly(0);
                setIsExploringAnalysis(false);
                if (enriched.timeline?.[0]) {
                  loadBoardPosition(enriched.timeline[0].fen, enriched.userSide || 'white');
                }
              }}
              activeReviewPly={activeReviewPly}
              isExploringAnalysis={isExploringAnalysis}
              jumpToReviewPly={jumpToReviewPly}
              showBookArrows={showBookArrows}
              setShowBookArrows={setShowBookArrows}
              analysisPrinciples={analysisPrinciples}
              onOpenOpeningPack={handleOpenOpeningPack}
              onOpenOpeningInTheory={handleOpenOpeningInTheory}
              onSaveOpeningAsDrill={handleSaveOpeningAsDrill}
              onSparFromCurrentPosition={(title) =>
                handleStartCustomSparring(fen, boardOrientation, title)
              }
              onPlayBookContinuation={handlePlayBookContinuation}
              keyMoments={keyMoments}
              activeKeyMoment={activeKeyMoment}
              keyMomentResult={keyMomentResult}
              onStartKeyMoment={handleStartKeyMoment}
              onRevealKeyMoment={handleRevealKeyMoment}
              onCloseKeyMoment={handleCloseKeyMoment}
              blunderPuzzles={blunderPuzzles}
              currentBlunderPuzzle={currentBlunderPuzzle}
              setSelectedBlunderId={setSelectedBlunderId}
              onDeleteBlunder={(id) => setBlunderPuzzles((p) => p.filter((x) => x.id !== id))}
              customPgnLessons={customPgnLessons}
              currentPgnLesson={currentPgnLesson}
              setSelectedPgnId={setSelectedPgnId}
              onDeletePgnLesson={(id) => setCustomPgnLessons((p) => p.filter((x) => x.id !== id))}
              setShowPgnModal={setShowPgnModal}
            />
          )}

          {mode === 'book' && (
            <BookPanel
              chapters={CHESS_BOOK_CHAPTERS}
              currentChapter={currentChapter}
              setSelectedChapterId={setSelectedChapterId}
              readChapters={readChapters}
              onToggleRead={(id) =>
                setReadChapters((prev) =>
                  prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                )
              }
              activeBookDiagram={activeBookDiagram}
              bookMoveIdx={bookMoveIdx}
              jumpToBookMove={jumpToBookMove}
              bookAutoPlay={bookAutoPlay}
              onToggleBookAutoPlay={() => {
                if (!activeBookDiagram) return;
                if (bookMoveIdx >= activeBookDiagram.moves.length) {
                  jumpToBookMove(activeBookDiagram, 0, true);
                  setBookAutoPlay(true);
                } else {
                  setBookAutoPlay((p) => !p);
                }
              }}
              onOpenQuizCategory={handleOpenQuizCategory}
              onOpenSparringGroup={handleOpenSparringGroup}
              onOpenOpeningPack={handleOpenOpeningPack}
              onSparFromCurrentPosition={(title) =>
                handleStartCustomSparring(fen, boardOrientation, title)
              }
              pawnStructures={PAWN_STRUCTURES}
              repertoireGuide={REPERTOIRE_BOOK_GUIDE}
              bookNotes={bookNotes}
              onSaveBookNote={handleSaveBookNote}
              bookBookmarks={bookBookmarks}
              onToggleBookBookmark={handleToggleBookBookmark}
              glossaryTerms={CHESS_GLOSSARY}
              recommendedChapterIds={recommendedChapterIds}
              bookPlayAlongMode={bookPlayAlongMode}
              setBookPlayAlongMode={setBookPlayAlongMode}
            />
          )}
        </div>
      </main>
      )}

      {/* MOBILE BOTTOM-NAVIGATION (Daumen-Zone auf Smartphones < 768px) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#110e0b]/98 border-t border-amber-900/35 px-1 py-1.5 shadow-[0_-6px_24px_rgba(0,0,0,0.65)]">
        <div className="grid grid-cols-7 gap-0.5">
          {[
            { id: 'dashboard', label: 'Ich', icon: User },
            { id: 'openings', label: 'Eröffn.', icon: Compass },
            { id: 'sparring', label: 'Sparring', icon: Swords },
            { id: 'quiz', label: 'Quiz', icon: Brain },
            { id: 'drills', label: 'Drills', icon: Zap },
            { id: 'pgn', label: 'Partien', icon: Search },
            { id: 'book', label: 'Buch', icon: BookOpen }
          ].map((nav) => {
            const Icon = nav.icon;
            const active = mode === nav.id;
            return (
              <button
                key={nav.id}
                onClick={() => handleSwitchMode(nav.id)}
                className={`flex flex-col items-center justify-center py-1 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                  active ? 'text-amber-300 bg-amber-500/15' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="truncate max-w-full px-0.5">{nav.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* VISUELLER STELLUNGS-EDITOR MODAL */}
      {boardEditorOpen && (
        <BoardEditorModal
          initialFen={fen}
          onClose={() => setBoardEditorOpen(false)}
          onApplyFen={(customFen, sideChoice) => {
            setBoardEditorOpen(false);
            handleStartCustomSparring(customFen, sideChoice, 'Eigene Editor-Stellung');
          }}
        />
      )}

      {/* UNTERVERWANDLUNGS-MODAL */}
      {pendingPromotion && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-700 rounded-2xl p-5 max-w-xs w-full space-y-4 text-center shadow-2xl">
            <h3 className="text-sm font-bold text-amber-300">Bauernumwandlung wählen</h3>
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
            <button onClick={() => setPendingPromotion(null)} className="text-xs text-stone-400">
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
              <h3 className="text-base font-bold text-amber-300">Lichess-Studie / PGN importieren</h3>
              <button onClick={() => setShowPgnModal(false)} className="text-stone-400 hover:text-white">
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
              <div className="p-2 rounded-lg bg-rose-950/60 text-xs text-rose-200">{pgnError}</div>
            )}
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowPgnModal(false)} className="px-4 py-2 rounded-xl bg-stone-800 text-xs text-stone-300">
                Abbrechen
              </button>
              <button onClick={handlePgnImport} className="px-4 py-2 rounded-xl bg-amber-500 text-stone-950 text-xs font-bold">
                Importieren
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
