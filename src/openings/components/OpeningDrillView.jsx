import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { BookOpen, GitBranch, Trophy, RotateCcw, Undo2, Eye, ChevronLeft, AlertTriangle, CheckCircle2, Repeat, Layers, Search, Cpu, Activity, Zap, X, Flame, Target, HelpCircle, Shuffle, Upload, Sparkles, RefreshCw, SkipForward, Play, Trash2, Star, Download } from 'lucide-react';
import { playChessSound, cleanFenKey, ENGINE_ARROW_COLOR } from '../utils/audioAndFen';
import { getBoardTheme } from '../../utils/boardThemes';
import { analyzePositionPrinciples } from '../engine/chessEngine';
import { DRILL_REPERTOIRE_PACKS } from '../data/drillPacks';
import {
  DRILL_STORAGE_PROGRESS_KEY,
  DRILL_STORAGE_CUSTOM_PACKS_KEY,
  DRILL_STORAGE_ENGINE_EXTRAS_KEY,
  DRILL_STORAGE_SESSIONS_KEY,
  DRILL_STORAGE_ACTIVE_PACK_KEY,
  DRILL_STORAGE_SUBMODE_KEY,
  dedupeDrills,
  sortDrillsBySimilarity,
  getBuiltPackCached,
  expandDrillsToFlashcards,
  generateEngineWeirdMoveDrillsAsync,
  parsePgnToDrillPack,
  isDrillUnsuccessful,
  updateDrillSr
} from '../utils/drillBuilder';

const EMPTY_DRILL_LIST = [];

const OpeningDrillView = ({
  muted,
  onJumpToExplore,
  engineResult,
  stockfishStatus,
  isOffline,
  onRequestEngineFen,
  requestedPackId,
  onRequestedPackHandled,
  boardThemeId = 'walnut'
}) => {
  const boardTheme = getBoardTheme(boardThemeId);
  const [customPacks, setCustomPacks] = useState(() => {
    try {
      const saved = localStorage.getItem(DRILL_STORAGE_CUSTOM_PACKS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [srProgress, setSrProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(DRILL_STORAGE_PROGRESS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [engineExtrasByPack, setEngineExtrasByPack] = useState(() => {
    try {
      const saved = localStorage.getItem(DRILL_STORAGE_ENGINE_EXTRAS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [savedSessions, setSavedSessions] = useState(() => {
    try {
      const saved = localStorage.getItem(DRILL_STORAGE_SESSIONS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [isGeneratingEngine, setIsGeneratingEngine] = useState(false);
  const [engineProgress, setEngineProgress] = useState(null);
  const [engineNotice, setEngineNotice] = useState('');

  const [selectedPackId, setSelectedPackId] = useState(() => {
    try {
      return localStorage.getItem(DRILL_STORAGE_ACTIVE_PACK_KEY) || null;
    } catch {
      return null;
    }
  });
  const [drillSubMode, setDrillSubMode] = useState(() => {
    try {
      const saved = localStorage.getItem(DRILL_STORAGE_SUBMODE_KEY);
      return saved === 'flashcards' ? 'flashcards' : 'chains';
    } catch {
      return 'chains';
    }
  });
  const [sideFilter, setSideFilter] = useState('all');
  const [favoritePackIds, setFavoritePackIds] = useState(() => {
    try {
      const saved = localStorage.getItem('uom_drill_favorites_v1');
      const arr = saved ? JSON.parse(saved) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  });
  const toggleFavoritePack = (packId) => {
    setFavoritePackIds((prev) => {
      const next = prev.includes(packId) ? prev.filter((id) => id !== packId) : [packId, ...prev];
      try { localStorage.setItem('uom_drill_favorites_v1', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const handleExportCustomPackPgn = (pack) => {
    if (!pack || !Array.isArray(pack.lines)) return;
    const pgnBlocks = pack.lines.map((line, idx) => {
      const moveTokens = [];
      (line.moves || []).forEach((san, ply) => {
        if (ply % 2 === 0) moveTokens.push(`${Math.floor(ply / 2) + 1}. ${san}`);
        else moveTokens.push(san);
      });
      return [
        `[Event "${pack.name} - ${line.label || `Variante ${idx + 1}`}"]`,
        `[Site "SchachMaster"]`,
        `[Result "*"]`,
        '',
        `${moveTokens.join(' ')} *`
      ].join('\n');
    });
    const blob = new Blob([pgnBlocks.join('\n\n')], { type: 'application/x-chess-pgn' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(pack.name || 'repertoire').replace(/[^a-zA-Z0-9_-]+/g, '_')}.pgn`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const [packSearch, setPackSearch] = useState('');

  const [drillFilter, setDrillFilter] = useState('all');
  const [lengthFilter, setLengthFilter] = useState('mixed');
  const [filterFallbackNotice, setFilterFallbackNotice] = useState('');
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [confirmResetPack, setConfirmResetPack] = useState(false);

  const [activeQueue, setActiveQueue] = useState([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [sessionDone, setSessionDone] = useState(false);
  const [sessionFailedIds, setSessionFailedIds] = useState([]);
  const [sessionCompletedIds, setSessionCompletedIds] = useState([]);

  const [drillGame, setDrillGame] = useState(() => new Chess());
  const [drillFen, setDrillFen] = useState(() => new Chess().fen());
  const [drillOrientation, setDrillOrientation] = useState('white');
  const [drillPhase, setDrillPhase] = useState('idle');
  const [stepCursor, setStepCursor] = useState(0);
  const [hadMistakeOnCurrent, setHadMistakeOnCurrent] = useState(false);
  const [wrongMessage, setWrongMessage] = useState(null);
  const [expectedArrow, setExpectedArrow] = useState(null);
  const [hintSquare, setHintSquare] = useState(null);
  const [lastMoveSquares, setLastMoveSquares] = useState({});
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [optionSquares, setOptionSquares] = useState({});
  const [streak, setStreak] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);

  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [sandboxMoves, setSandboxMoves] = useState([]);
  const [sandboxBaseFen, setSandboxBaseFen] = useState(null);
  const [sandboxGame, setSandboxGame] = useState(null);

  const [showPgnModal, setShowPgnModal] = useState(false);
  const [postBookMode, setPostBookMode] = useState(false);
  const [lineAddOpen, setLineAddOpen] = useState(false);
  const [lineAddMoves, setLineAddMoves] = useState('');
  const [lineAddLabel, setLineAddLabel] = useState('');
  const [lineAddNote, setLineAddNote] = useState('');
  const [lineAddErr, setLineAddErr] = useState('');
  const [pgnTitle, setPgnTitle] = useState('');
  const [pgnSide, setPgnSide] = useState('white');
  const [pgnInput, setPgnInput] = useState('');
  const [pgnError, setPgnError] = useState('');

  const boardWrapRef = useRef(null);
  const [boardWidth, setBoardWidth] = useState(480);
  const timerRefs = useRef([]);
  const engineJobIdRef = useRef(0);
  const goToNextDrillRef = useRef(() => {});
  const hasRestoredInitialRef = useRef(false);

  const clearTimers = () => {
    timerRefs.current.forEach((id) => clearTimeout(id));
    timerRefs.current = [];
  };

  useEffect(() => {
    return () => {
      engineJobIdRef.current++;
      clearTimers();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (onRequestEngineFen) onRequestEngineFen(null);
    };
  }, [onRequestEngineFen]);

  useEffect(() => {
    const updateWidth = () => {
      if (boardWrapRef.current) {
        setBoardWidth(Math.max(260, Math.min(540, boardWrapRef.current.clientWidth)));
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [selectedPackId, analysisOpen]);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(DRILL_STORAGE_PROGRESS_KEY, JSON.stringify(srProgress));
      } catch {
        // ignore quota errors
      }
    }, 350);
    return () => clearTimeout(t);
  }, [srProgress]);

  useEffect(() => {
    try {
      localStorage.setItem(DRILL_STORAGE_CUSTOM_PACKS_KEY, JSON.stringify(customPacks));
    } catch {
      // ignore quota errors
    }
  }, [customPacks]);

  useEffect(() => {
    try {
      localStorage.setItem(DRILL_STORAGE_ENGINE_EXTRAS_KEY, JSON.stringify(engineExtrasByPack));
    } catch {
      // ignore quota errors
    }
  }, [engineExtrasByPack]);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(DRILL_STORAGE_SESSIONS_KEY, JSON.stringify(savedSessions));
      } catch {
        // ignore quota errors
      }
    }, 400);
    return () => clearTimeout(t);
  }, [savedSessions]);

  useEffect(() => {
    try {
      if (selectedPackId) localStorage.setItem(DRILL_STORAGE_ACTIVE_PACK_KEY, selectedPackId);
      else localStorage.removeItem(DRILL_STORAGE_ACTIVE_PACK_KEY);
    } catch {
      // ignore quota errors
    }
  }, [selectedPackId]);

  useEffect(() => {
    try {
      localStorage.setItem(DRILL_STORAGE_SUBMODE_KEY, drillSubMode);
    } catch {
      // ignore quota errors
    }
  }, [drillSubMode]);

  const allPacks = useMemo(() => {
    const base = [...DRILL_REPERTOIRE_PACKS, ...customPacks];
    const favSet = new Set(favoritePackIds);
    const favWhite = base.filter((p) => favSet.has(p.id) && p.side === 'white');
    const favBlack = base.filter((p) => favSet.has(p.id) && p.side === 'black');
    const mixed = [];
    if (favWhite.length >= 2) {
      mixed.push({
        id: 'fav-mixed-white',
        name: `★ Mein Weiß-Repertoire gemischt (${favWhite.length} Pakete)`,
        eco: 'MIX',
        side: 'white',
        minDeviationPly: 1,
        description: `Cross-Repertoire-Abfrage über alle deine angepinnten Weiß-Eröffnungen: ${favWhite.map((p) => p.name).join(', ')}.`,
        lines: favWhite.flatMap((p) => (p.lines || []).slice(0, 8).map((l) => ({ ...l, label: `${p.name}: ${l.label}` })))
      });
    }
    if (favBlack.length >= 2) {
      mixed.push({
        id: 'fav-mixed-black',
        name: `★ Mein Schwarz-Repertoire gemischt (${favBlack.length} Pakete)`,
        eco: 'MIX',
        side: 'black',
        minDeviationPly: 2,
        description: `Cross-Repertoire-Abfrage über alle deine angepinnten Schwarz-Eröffnungen: ${favBlack.map((p) => p.name).join(', ')}.`,
        lines: favBlack.flatMap((p) => (p.lines || []).slice(0, 8).map((l) => ({ ...l, label: `${p.name}: ${l.label}` })))
      });
    }
    return [...mixed, ...base];
  }, [customPacks, favoritePackIds]);

  const packsById = useMemo(() => {
    const map = {};
    allPacks.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, [allPacks]);

  // Nur Pakete mit gespeichertem Fortschritt müssen für die Übersicht analysiert werden
  const packsWithProgressSet = useMemo(() => {
    const set = new Set();
    Object.keys(srProgress).forEach((drillId) => {
      const sep = drillId.indexOf('::');
      if (sep > 0) set.add(drillId.slice(0, sep));
    });
    return set;
  }, [srProgress]);

  const getBuiltPack = (packId) => {
    const pack = packsById[packId];
    if (!pack) return null;
    return getBuiltPackCached(pack);
  };

  const getSessionKey = (packId, mode = drillSubMode) =>
    mode === 'flashcards' ? `${packId}::flashcards` : packId;

  // On-Demand Pack-Drills: baut ein Paket erst, wenn es wirklich geöffnet oder abgefragt wird
  const drillListMemoRef = useRef(new Map());
  const getPackDrills = (packId, mode = drillSubMode) => {
    const pack = packsById[packId];
    if (!pack) return EMPTY_DRILL_LIST;
    const built = getBuiltPackCached(pack);
    const extras = engineExtrasByPack[packId];
    const extrasLen = extras ? extras.length : 0;
    const cacheKey = `${packId}|${mode}|${extrasLen}|${pack.isCustom ? pack.lines.length : 0}`;
    const cached = drillListMemoRef.current.get(cacheKey);
    if (cached) return cached;

    let result;
    if (mode === 'flashcards') {
      const baseFc = built?.flashcards || EMPTY_DRILL_LIST;
      if (extrasLen === 0) {
        result = baseFc;
      } else {
        const extraFc = expandDrillsToFlashcards(extras);
        result = sortDrillsBySimilarity(dedupeDrills([...baseFc, ...extraFc]));
      }
    } else {
      const baseChains = built?.drills || EMPTY_DRILL_LIST;
      if (extrasLen === 0) {
        result = baseChains;
      } else {
        result = sortDrillsBySimilarity(dedupeDrills([...baseChains, ...extras]));
      }
    }
    drillListMemoRef.current.set(cacheKey, result);
    return result;
  };

  // Blitzschnelle Paket-Zahlen (0 ms für eingebaute Pakete ohne Extras!)
  const getPackCountFast = (pack, mode = drillSubMode) => {
    if (!pack) return 0;
    const extras = engineExtrasByPack[pack.id];
    if (!pack.isCustom && pack.staticCounts && (!extras || extras.length === 0)) {
      return mode === 'flashcards' ? pack.staticCounts.flashcards : pack.staticCounts.chains;
    }
    return getPackDrills(pack.id, mode).length;
  };

  const totalDrillCounts = useMemo(() => {
    let chains = 0;
    let flashcards = 0;
    allPacks.forEach((p) => {
      chains += getPackCountFast(p, 'chains');
      flashcards += getPackCountFast(p, 'flashcards');
    });
    return { chains, flashcards };
  }, [allPacks, engineExtrasByPack]);

  const activePack = packsById[selectedPackId] || null;
  const activeDrill = activeQueue[queueIndex] || null;

  const matchesActiveFilters = (d, filterType, lenType, progressMap, mode = drillSubMode) => {
    const now = Date.now();
    const rec = progressMap[d.id];
    if (filterType === 'due' && rec && rec.dueAt > now) return false;
    if (filterType === 'errors' && !isDrillUnsuccessful(rec)) return false;
    if (filterType === 'weird' && d.kind !== 'weird' && d.kind !== 'trap') return false;
    if (filterType === 'main' && d.kind !== 'main' && d.kind !== 'sideline') return false;
    if (mode !== 'flashcards') {
      if (lenType === 'short' && d.userMoveCount > 2) return false;
      if (lenType === 'long' && d.userMoveCount < 3) return false;
    }
    return true;
  };

  // Lazy Stats: Unberührte eingebaute Pakete brauchen 0 Chess-Aufrufe!
  const packStatsCache = useMemo(() => {
    const now = Date.now();
    const stats = {};
    allPacks.forEach((p) => {
      const hasExtras = Boolean(engineExtrasByPack[p.id]?.length);
      const hasProgress = packsWithProgressSet.has(p.id);
      if (!p.isCustom && p.staticCounts && !hasExtras && !hasProgress) {
        stats[p.id] = {
          chains: { total: p.staticCounts.chains, mastered: 0, due: p.staticCounts.chains, errors: 0 },
          flashcards: { total: p.staticCounts.flashcards, mastered: 0, due: p.staticCounts.flashcards, errors: 0 }
        };
        return;
      }
      const calc = (list) => {
        let mastered = 0, due = 0, errors = 0, rusty = 0;
        const FOURTEEN_DAYS = 14 * 86400000;
        for (let i = 0; i < list.length; i++) {
          const rec = srProgress[list[i].id];
          if (!rec) due++;
          else {
            if (rec.mastered) mastered++;
            if (isDrillUnsuccessful(rec)) errors++;
            if (rec.dueAt <= now) due++;
            const lastTs = rec.lastReviewedAt || (rec.dueAt ? rec.dueAt - 86400000 : 0);
            if (rec.mastered && lastTs > 0 && now - lastTs > FOURTEEN_DAYS) rusty++;
          }
        }
        return { total: list.length, mastered, due, errors, rusty };
      };
      stats[p.id] = {
        chains: calc(getPackDrills(p.id, 'chains')),
        flashcards: calc(getPackDrills(p.id, 'flashcards'))
      };
    });
    return stats;
  }, [allPacks, engineExtrasByPack, srProgress, packsWithProgressSet]);

  const getPackStats = (packId, mode = drillSubMode) => {
    const entry = packStatsCache[packId];
    if (!entry) return { total: 0, mastered: 0, due: 0, errors: 0 };
    return mode === 'flashcards' ? entry.flashcards : entry.chains;
  };

  const getSavedSessionSummary = (packId, mode = drillSubMode) => {
    const saved = savedSessions[getSessionKey(packId, mode)];
    if (!saved || !Array.isArray(saved.queueIds) || saved.queueIds.length === 0) return null;
    const drills = getPackDrills(packId, mode);
    const byId = new Map(drills.map((d) => [d.id, d]));
    const validQueue = saved.queueIds.map((id) => byId.get(id)).filter(Boolean);
    if (validQueue.length === 0) return null;
    const clampedIdx = Math.max(0, Math.min(saved.queueIndex || 0, validQueue.length - 1));
    const completedValid = (saved.completedIds || []).filter((id) => byId.has(id));
    const failedValid = (saved.failedIds || []).filter((id) => byId.has(id));
    const hasProgress = Boolean(saved.sessionDone || clampedIdx > 0 || completedValid.length > 0 || failedValid.length > 0);
    return {
      ...saved,
      validQueue,
      clampedIdx,
      completedValid,
      failedValid,
      hasProgress
    };
  };

  const launchDrill = (drill, packObj) => {
    clearTimers();
    if (!drill || !packObj) return;

    setSessionDone(false);
    setAnalysisOpen(false);
    setSandboxMoves([]);
    setSandboxBaseFen(null);
    setSandboxGame(null);
    setDrillOrientation(packObj.side);
    setStepCursor(0);
    setHadMistakeOnCurrent(false);
    setWrongMessage(null);
    setExpectedArrow(null);
    setHintSquare(null);
    setSelectedSquare(null);
    setOptionSquares({});
    setLastMoveSquares({});

    const createStartBoard = () => {
      if (drill.baseFen) {
        try {
          return new Chess(drill.baseFen);
        } catch {
          return new Chess();
        }
      }
      return new Chess();
    };

    const startG = createStartBoard();
    if (drill.setupMoves.length === 0) {
      setDrillGame(startG);
      setDrillFen(startG.fen());
      setDrillPhase('user');
      return;
    }

    const animateCount = drill.isFlashcard ? 1 : 2;
    const skipUntil = Math.max(0, drill.setupMoves.length - animateCount);
    for (let i = 0; i < skipUntil; i++) {
      startG.move(drill.setupMoves[i]);
    }
    setDrillGame(new Chess(startG.fen()));
    setDrillFen(startG.fen());
    setDrillPhase('setup');

    const remainingSetup = drill.setupMoves.slice(skipUntil);
    const delayMs = drill.isFlashcard ? 240 : 340;
    remainingSetup.forEach((san, idx) => {
      const t = setTimeout(() => {
        const res = startG.move(san);
        if (res) {
          setDrillGame(new Chess(startG.fen()));
          setDrillFen(startG.fen());
          setLastMoveSquares({
            [res.from]: { backgroundColor: 'rgba(245, 158, 11, 0.30)' },
            [res.to]: { backgroundColor: 'rgba(245, 158, 11, 0.48)' }
          });
          playChessSound(res.captured ? 'capture' : 'move', muted);
        }
        if (idx === remainingSetup.length - 1) {
          setDrillPhase('user');
        }
      }, delayMs * (idx + 1));
      timerRefs.current.push(t);
    });
  };

  const persistPackSession = (packId, data, mode = drillSubMode) => {
    if (!packId) return;
    const sKey = getSessionKey(packId, mode);
    setSavedSessions((prev) => ({
      ...prev,
      [sKey]: {
        ...data,
        updatedAt: Date.now()
      }
    }));
  };

  const startPackSession = (
    packId,
    filterType = drillFilter,
    lenType = lengthFilter,
    shuffleMode = false,
    explicitDrillIds = null,
    modeOverride = drillSubMode
  ) => {
    clearTimers();
    const packObj = allPacks.find((p) => p.id === packId);
    if (!packObj) return;

    if (packId !== selectedPackId) {
      engineJobIdRef.current++;
      setIsGeneratingEngine(false);
      setEngineProgress(null);
      setEngineNotice('');
    }

    const allDrills = getPackDrills(packId, modeOverride);
    let filtered;
    let effectiveFilter = filterType;
    let effectiveLen = modeOverride === 'flashcards' ? 'mixed' : lenType;

    if (Array.isArray(explicitDrillIds) && explicitDrillIds.length > 0) {
      const idSet = new Set(explicitDrillIds);
      filtered = allDrills.filter((d) => idSet.has(d.id));
      setFilterFallbackNotice('');
    } else {
      filtered = allDrills.filter((d) =>
        matchesActiveFilters(d, filterType, effectiveLen, srProgress, modeOverride)
      );
      if (filtered.length === 0) {
        if (filterType === 'errors') {
          setFilterFallbackNotice(
            'Aktuell gibt es keine nicht erfolgreichen Abfragen in diesem Modus – alle bisherigen Fehler wurden gemeistert!'
          );
          if (selectedPackId === packId && modeOverride === drillSubMode && activeQueue.length > 0) {
            return;
          }
          effectiveFilter = 'all';
          filtered = allDrills;
        } else {
          setFilterFallbackNotice(
            `Für diese Filter-Kombination wurden 0 Aufgaben gefunden – alle ${allDrills.length} Aufgaben werden angezeigt.`
          );
          effectiveFilter = 'all';
          effectiveLen = 'mixed';
          filtered = allDrills;
        }
      } else {
        setFilterFallbackNotice('');
      }
    }

    if (shuffleMode) {
      filtered = [...filtered].sort(() => Math.random() - 0.5);
    }

    setDrillFilter(effectiveFilter);
    setLengthFilter(effectiveLen);
    setStreak(0);
    setSessionCorrect(0);
    setSessionTotal(0);
    setSessionFailedIds([]);
    setSessionCompletedIds([]);
    setAnalysisOpen(false);
    if (onRequestEngineFen) onRequestEngineFen(null);
    setSelectedPackId(packId);
    setActiveQueue(filtered);
    setQueueIndex(0);
    setSessionDone(false);
    setConfirmResetPack(false);

    persistPackSession(
      packId,
      {
        queueIds: filtered.map((d) => d.id),
        queueIndex: 0,
        drillFilter: effectiveFilter,
        lengthFilter: effectiveLen,
        sessionDone: false,
        streak: 0,
        sessionCorrect: 0,
        sessionTotal: 0,
        failedIds: [],
        completedIds: []
      },
      modeOverride
    );

    if (filtered.length > 0) {
      launchDrill(filtered[0], packObj);
    }
  };

  const resumePackSession = (packId, modeOverride = drillSubMode) => {
    clearTimers();
    const packObj = allPacks.find((p) => p.id === packId);
    if (!packObj) return;

    const summary = getSavedSessionSummary(packId, modeOverride);
    if (!summary || !summary.hasProgress || summary.sessionDone) {
      startPackSession(packId, 'all', 'mixed', false, null, modeOverride);
      return;
    }

    if (packId !== selectedPackId) {
      engineJobIdRef.current++;
      setIsGeneratingEngine(false);
      setEngineProgress(null);
      setEngineNotice('');
    }

    setAnalysisOpen(false);
    if (onRequestEngineFen) onRequestEngineFen(null);
    setSelectedPackId(packId);
    setDrillFilter(summary.drillFilter || 'all');
    setLengthFilter(modeOverride === 'flashcards' ? 'mixed' : (summary.lengthFilter || 'mixed'));
    setFilterFallbackNotice('');
    setActiveQueue(summary.validQueue);
    setQueueIndex(summary.clampedIdx);
    setSessionDone(false);
    setStreak(summary.streak || 0);
    setSessionCorrect(summary.sessionCorrect || 0);
    setSessionTotal(summary.sessionTotal || 0);
    setSessionFailedIds(summary.failedValid);
    setSessionCompletedIds(summary.completedValid);
    setConfirmResetPack(false);

    launchDrill(summary.validQueue[summary.clampedIdx], packObj);
  };

  const switchDrillSubMode = (nextMode) => {
    if (nextMode === drillSubMode) return;
    setDrillSubMode(nextMode);
    setFilterFallbackNotice('');
    if (selectedPackId) {
      const summary = getSavedSessionSummary(selectedPackId, nextMode);
      if (summary && summary.hasProgress && !summary.sessionDone) {
        resumePackSession(selectedPackId, nextMode);
      } else {
        startPackSession(selectedPackId, 'all', 'mixed', false, null, nextMode);
      }
    }
  };

  const startUnsuccessfulRetry = (packId, preferRoundFailed = false, modeOverride = drillSubMode) => {
    const allDrills = getPackDrills(packId, modeOverride);
    const openErrorIds = allDrills.filter((d) => isDrillUnsuccessful(srProgress[d.id])).map((d) => d.id);
    const roundFailedIds =
      packId === selectedPackId && modeOverride === drillSubMode
        ? sessionFailedIds
        : (getSavedSessionSummary(packId, modeOverride)?.failedValid || []);
    const mergedIds = Array.from(
      new Set(preferRoundFailed ? [...roundFailedIds, ...openErrorIds] : [...openErrorIds, ...roundFailedIds])
    );

    if (mergedIds.length === 0) {
      setFilterFallbackNotice(
        'Aktuell gibt es keine nicht erfolgreichen Abfragen in diesem Modus – alle bisherigen Fehler wurden gemeistert!'
      );
      return;
    }

    startPackSession(packId, 'errors', 'mixed', false, mergedIds, modeOverride);
  };

  // Wenn der Nutzer aus dem Eröffnungs-Atlas direkt „Abfrage starten“ klickt
  useEffect(() => {
    if (!requestedPackId) return;
    const packObj = allPacks.find((p) => p.id === requestedPackId);
    if (packObj) {
      hasRestoredInitialRef.current = true;
      const summary = getSavedSessionSummary(requestedPackId, drillSubMode);
      if (summary && summary.hasProgress && !summary.sessionDone) {
        resumePackSession(requestedPackId, drillSubMode);
      } else {
        startPackSession(requestedPackId, 'all', 'mixed', false, null, drillSubMode);
      }
    }
    if (onRequestedPackHandled) onRequestedPackHandled();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedPackId]);

  // Beim Zurückkehren aus dem Theorie-Tab oder nach Reload: letzte aktive Session automatisch wiederherstellen
  // StrictMode-sicher: Cleanup setzt das Flag zurück, damit ein Doppel-Mount die Setup-Timer nicht dauerhaft abbricht
  useEffect(() => {
    if (requestedPackId) return undefined;
    if (hasRestoredInitialRef.current) return undefined;
    hasRestoredInitialRef.current = true;
    if (!selectedPackId) return () => { hasRestoredInitialRef.current = false; };

    const packObj = allPacks.find((p) => p.id === selectedPackId);
    if (!packObj) {
      setSelectedPackId(null);
      return () => { hasRestoredInitialRef.current = false; };
    }

    const summary = getSavedSessionSummary(selectedPackId, drillSubMode);
    if (summary) {
      setAnalysisOpen(false);
      setDrillFilter(summary.drillFilter || 'all');
      setLengthFilter(drillSubMode === 'flashcards' ? 'mixed' : (summary.lengthFilter || 'mixed'));
      setActiveQueue(summary.validQueue);
      setQueueIndex(summary.clampedIdx);
      setSessionDone(Boolean(summary.sessionDone));
      setStreak(summary.streak || 0);
      setSessionCorrect(summary.sessionCorrect || 0);
      setSessionTotal(summary.sessionTotal || 0);
      setSessionFailedIds(summary.failedValid);
      setSessionCompletedIds(summary.completedValid);
      if (!summary.sessionDone && summary.validQueue[summary.clampedIdx]) {
        launchDrill(summary.validQueue[summary.clampedIdx], packObj);
      }
    } else {
      startPackSession(selectedPackId, 'all', 'mixed', false, null, drillSubMode);
    }

    return () => {
      hasRestoredInitialRef.current = false;
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fortschritt der aktiven Runde automatisch in localStorage sichern
  useEffect(() => {
    if (!selectedPackId || activeQueue.length === 0) return;
    const sKey = getSessionKey(selectedPackId, drillSubMode);
    setSavedSessions((prev) => ({
      ...prev,
      [sKey]: {
        queueIds: activeQueue.map((d) => d.id),
        queueIndex,
        drillFilter,
        lengthFilter,
        sessionDone,
        streak,
        sessionCorrect,
        sessionTotal,
        failedIds: sessionFailedIds,
        completedIds: sessionCompletedIds,
        updatedAt: Date.now()
      }
    }));
  }, [
    selectedPackId,
    drillSubMode,
    activeQueue,
    queueIndex,
    drillFilter,
    lengthFilter,
    sessionDone,
    streak,
    sessionCorrect,
    sessionTotal,
    sessionFailedIds,
    sessionCompletedIds
  ]);

  const goToNextDrill = () => {
    if (!activePack) return;
    const nextIdx = queueIndex + 1;
    if (nextIdx >= activeQueue.length) {
      clearTimers();
      setSessionDone(true);
      setDrillPhase('idle');
      return;
    }
    setQueueIndex(nextIdx);
    launchDrill(activeQueue[nextIdx], activePack);
  };

  goToNextDrillRef.current = goToNextDrill;

  const handleExpandWeirdMoves = async () => {
    if (!activePack || isGeneratingEngine) return;
    const packId = activePack.id;
    const packSnapshot = activePack;
    const base = getBuiltPack(packId);
    if (!base) return;

    const currentExtras = engineExtrasByPack[packId] || [];
    const jobId = ++engineJobIdRef.current;

    setIsGeneratingEngine(true);
    setEngineNotice('');
    setEngineProgress({ done: 0, total: Math.min(packSnapshot.lines.length, 14), added: 0 });

    try {
      const newlyGenerated = await generateEngineWeirdMoveDrillsAsync(
        packSnapshot,
        base,
        currentExtras,
        24,
        (prog) => {
          if (engineJobIdRef.current === jobId) {
            setEngineProgress(prog);
          }
        },
        () => engineJobIdRef.current !== jobId
      );

      if (engineJobIdRef.current !== jobId) return;

      if (newlyGenerated.length === 0) {
        setEngineNotice('Alle eindeutigen komischen Züge aus diesem Eröffnungsbereich wurden bereits generiert.');
        return;
      }

      setEngineExtrasByPack((prev) => ({
        ...prev,
        [packId]: dedupeDrills([...(prev[packId] || []), ...newlyGenerated])
      }));

      const existingQueueIds = new Set(activeQueue.map((d) => d.id));
      const candidatesForMode =
        drillSubMode === 'flashcards'
          ? dedupeDrills(expandDrillsToFlashcards(newlyGenerated))
          : dedupeDrills(newlyGenerated);
      const matchingNew = candidatesForMode.filter(
        (d) =>
          !existingQueueIds.has(d.id) &&
          matchesActiveFilters(d, drillFilter, lengthFilter, srProgress, drillSubMode)
      );

      if (matchingNew.length > 0) {
        const startNewIdx = activeQueue.length;
        setActiveQueue((prev) => dedupeDrills([...prev, ...matchingNew]));
        if (sessionDone) {
          setQueueIndex(startNewIdx);
          launchDrill(matchingNew[0], packSnapshot);
        }
        setEngineNotice(
          `+${newlyGenerated.length} neue komische Züge gespeichert (${matchingNew.length} an die laufende Runde angehängt).`
        );
      } else {
        setEngineNotice(
          `+${newlyGenerated.length} neue komische Züge gespeichert – wähle „Alle“ oder „Komische Züge“, um sie zu üben.`
        );
      }
    } finally {
      if (engineJobIdRef.current === jobId) {
        setIsGeneratingEngine(false);
        setEngineProgress(null);
      }
    }
  };

  const handleCancelEngineGeneration = () => {
    engineJobIdRef.current++;
    setIsGeneratingEngine(false);
    setEngineProgress(null);
    setEngineNotice('Suche abgebrochen.');
  };

  const showExpectedMoveArrow = (san) => {
    const g = new Chess(drillGame.fen());
    try {
      const m = g.move(san);
      if (m) {
        setExpectedArrow({ startSquare: m.from, endSquare: m.to, color: 'rgba(34, 197, 94, 0.96)' });
        return m;
      }
    } catch {
      return null;
    }
    return null;
  };

  const markCurrentDrillMistakeOnce = () => {
    if (!activeDrill || hadMistakeOnCurrent) return;
    setHadMistakeOnCurrent(true);
    setStreak(0);
    setSessionFailedIds((prev) => (prev.includes(activeDrill.id) ? prev : [...prev, activeDrill.id]));
    setSrProgress((prev) => ({
      ...prev,
      [activeDrill.id]: updateDrillSr(prev[activeDrill.id], true)
    }));
  };

  const evaluateUserMove = (moveInput) => {
    if (!activeDrill || !activePack) return false;
    if (drillPhase !== 'user' && drillPhase !== 'wrong') return false;

    const testG = new Chess(drillGame.fen());
    let played = null;
    try {
      played = testG.move(moveInput);
    } catch {
      return false;
    }
    if (!played) return false;

    const expectedSan = activeDrill.steps[stepCursor];
    if (!expectedSan) return false;

    if (played.san === expectedSan) {
      setDrillGame(testG);
      setDrillFen(testG.fen());
      setSelectedSquare(null);
      setOptionSquares({});
      setHintSquare(null);
      setExpectedArrow(null);
      setWrongMessage(null);
      setLastMoveSquares({
        [played.from]: { backgroundColor: 'rgba(34, 197, 94, 0.35)' },
        [played.to]: { backgroundColor: 'rgba(34, 197, 94, 0.55)' }
      });

      if (testG.inCheck()) playChessSound('check', muted);
      else playChessSound(played.captured ? 'capture' : 'move', muted);

      const nextCursor = stepCursor + 1;
      if (nextCursor >= activeDrill.steps.length) {
        setDrillPhase('complete');
      if (postBookMode) setAnalysisOpen(true);
        setSessionCompletedIds((prev) => (prev.includes(activeDrill.id) ? prev : [...prev, activeDrill.id]));
        if (!hadMistakeOnCurrent) {
          setSrProgress((prev) => ({
            ...prev,
            [activeDrill.id]: updateDrillSr(prev[activeDrill.id], false)
          }));
          setSessionFailedIds((prev) => prev.filter((id) => id !== activeDrill.id));
          setSessionCorrect((c) => c + 1);
          setStreak((s) => s + 1);
        } else {
          setSessionFailedIds((prev) => (prev.includes(activeDrill.id) ? prev : [...prev, activeDrill.id]));
          setStreak(0);
        }
        setSessionTotal((t) => t + 1);

        if (autoAdvance) {
          const t = setTimeout(() => goToNextDrillRef.current(), 1200);
          timerRefs.current.push(t);
        }
      } else {
        setDrillPhase('computer');
        setStepCursor(nextCursor);
        const compSan = activeDrill.steps[nextCursor];
        const t = setTimeout(() => {
          const gComp = new Chess(testG.fen());
          const compRes = gComp.move(compSan);
          if (compRes) {
            setDrillGame(gComp);
            setDrillFen(gComp.fen());
            setLastMoveSquares({
              [compRes.from]: { backgroundColor: 'rgba(245, 158, 11, 0.30)' },
              [compRes.to]: { backgroundColor: 'rgba(245, 158, 11, 0.48)' }
            });
            playChessSound(compRes.captured ? 'capture' : 'move', muted);
          }
          setStepCursor(nextCursor + 1);
          setDrillPhase('user');
        }, 420);
        timerRefs.current.push(t);
      }
      return true;
    }

    markCurrentDrillMistakeOnce();
    setDrillPhase('wrong');
    setSelectedSquare(null);
    setOptionSquares({});
    setLastMoveSquares({
      [played.from]: { backgroundColor: 'rgba(239, 68, 68, 0.32)' },
      [played.to]: { backgroundColor: 'rgba(239, 68, 68, 0.55)' }
    });
    showExpectedMoveArrow(expectedSan);
    setWrongMessage(`Falsch! Du hast ${played.san} gespielt. Die einzige richtige Antwort ist ${expectedSan}.`);
    playChessSound('capture', muted);
    return false;
  };

  const currentDisplayGame = analysisOpen && sandboxGame ? sandboxGame : drillGame;
  const currentDisplayFen = analysisOpen && sandboxGame ? sandboxGame.fen() : drillFen;

  // Synchronisiere die aktive Stellung mit Stockfish, sobald Analyse-Modus geöffnet ist
  useEffect(() => {
    if (!onRequestEngineFen) return;
    if (selectedPackId && analysisOpen && currentDisplayFen) {
      onRequestEngineFen(currentDisplayFen);
    } else {
      onRequestEngineFen(null);
    }
  }, [selectedPackId, analysisOpen, currentDisplayFen, onRequestEngineFen]);

  const activeDrillHistoryForAnalysis = useMemo(() => {
    if (!activeDrill) return sandboxMoves;
    const playedInDrill = activeDrill.steps.slice(
      0,
      drillPhase === 'complete' ? activeDrill.steps.length : stepCursor
    );
    return [...activeDrill.setupMoves, ...playedInDrill, ...sandboxMoves];
  }, [activeDrill, drillPhase, stepCursor, sandboxMoves]);

  const activeDrillEngineResult = useMemo(() => {
    if (!analysisOpen || !engineResult) return null;
    if (engineResult.fen && cleanFenKey(engineResult.fen) !== cleanFenKey(currentDisplayFen)) {
      return null;
    }
    return engineResult;
  }, [analysisOpen, engineResult, currentDisplayFen]);

  const drillPrincipleAnalysis = useMemo(() => {
    if (!analysisOpen || !currentDisplayFen) return null;
    try {
      return analyzePositionPrinciples(
        currentDisplayFen,
        activeDrillHistoryForAnalysis,
        activeDrillEngineResult
      );
    } catch {
      return null;
    }
  }, [analysisOpen, currentDisplayFen, activeDrillHistoryForAnalysis, activeDrillEngineResult]);

  const toggleDrillAnalysis = () => {
    if (!analysisOpen) {
      clearTimers();
      setSandboxBaseFen(drillGame.fen());
      setSandboxGame(new Chess(drillGame.fen()));
      setSandboxMoves([]);
      setSelectedSquare(null);
      setOptionSquares({});
      setAnalysisOpen(true);
    } else {
      setAnalysisOpen(false);
      setSandboxMoves([]);
      setSandboxBaseFen(null);
      setSandboxGame(null);
      setSelectedSquare(null);
      setOptionSquares({});
    }
  };

  const makeSandboxMove = (moveInput) => {
    const baseG = sandboxGame ? new Chess(sandboxGame.fen()) : new Chess(drillGame.fen());
    let moved = null;
    try {
      moved = baseG.move(moveInput);
    } catch {
      return false;
    }
    if (!moved) return false;
    if (!sandboxBaseFen) setSandboxBaseFen(drillGame.fen());
    setSandboxGame(baseG);
    setSandboxMoves((prev) => [...prev, moved.san]);
    setSelectedSquare(null);
    setOptionSquares({});
    setLastMoveSquares({
      [moved.from]: { backgroundColor: 'rgba(6, 182, 212, 0.30)' },
      [moved.to]: { backgroundColor: 'rgba(6, 182, 212, 0.50)' }
    });
    if (baseG.inCheck()) playChessSound('check', muted);
    else playChessSound(moved.captured ? 'capture' : 'move', muted);
    return true;
  };

  const handleSandboxUndo = () => {
    if (sandboxMoves.length === 0) return;
    const nextMoves = sandboxMoves.slice(0, -1);
    const g = new Chess(sandboxBaseFen || drillGame.fen());
    let lastRes = null;
    for (const san of nextMoves) {
      lastRes = g.move(san);
    }
    setSandboxGame(g);
    setSandboxMoves(nextMoves);
    setSelectedSquare(null);
    setOptionSquares({});
    setLastMoveSquares(
      lastRes
        ? {
            [lastRes.from]: { backgroundColor: 'rgba(6, 182, 212, 0.25)' },
            [lastRes.to]: { backgroundColor: 'rgba(6, 182, 212, 0.45)' }
          }
        : {}
    );
  };

  const handleSandboxReset = () => {
    const base = sandboxBaseFen || drillGame.fen();
    setSandboxGame(new Chess(base));
    setSandboxMoves([]);
    setSelectedSquare(null);
    setOptionSquares({});
    setLastMoveSquares({});
  };

  const handleDrillDrop = ({ sourceSquare, targetSquare }) => {
    if (!targetSquare) return false;
    if (analysisOpen) {
      return makeSandboxMove({ from: sourceSquare, to: targetSquare, promotion: 'q' });
    }
    return evaluateUserMove({ from: sourceSquare, to: targetSquare, promotion: 'q' });
  };

  const handleDrillSquareClick = ({ square }) => {
    if (!analysisOpen && drillPhase !== 'user' && drillPhase !== 'wrong') return;
    const activeG = currentDisplayGame;
    if (selectedSquare === square) {
      setSelectedSquare(null);
      setOptionSquares({});
      return;
    }
    if (selectedSquare) {
      const ok = analysisOpen
        ? makeSandboxMove({ from: selectedSquare, to: square, promotion: 'q' })
        : evaluateUserMove({ from: selectedSquare, to: square, promotion: 'q' });
      if (ok) return;
    }
    const piece = activeG.get(square);
    if (piece && piece.color === activeG.turn()) {
      setSelectedSquare(square);
      const moves = activeG.moves({ square, verbose: true });
      const styles = { [square]: { background: 'rgba(250, 204, 21, 0.35)' } };
      moves.forEach((m) => {
        styles[m.to] = {
          background: m.captured
            ? 'radial-gradient(circle, rgba(239,68,68,.15) 60%, rgba(239,68,68,.85) 68%, transparent 72%)'
            : 'radial-gradient(circle, rgba(34,197,94,.85) 22%, transparent 25%)',
          borderRadius: '50%'
        };
      });
      setOptionSquares(styles);
    } else {
      setSelectedSquare(null);
      setOptionSquares({});
    }
  };

  const handleHint = () => {
    if (!activeDrill || (drillPhase !== 'user' && drillPhase !== 'wrong')) return;
    const expectedSan = activeDrill.steps[stepCursor];
    const g = new Chess(drillGame.fen());
    try {
      const m = g.move(expectedSan);
      if (m) setHintSquare(m.from);
    } catch {
      // ignore
    }
  };

  const handleRevealSolution = () => {
    if (!activeDrill) return;
    const expectedSan = activeDrill.steps[stepCursor];
    markCurrentDrillMistakeOnce();
    setDrillPhase('wrong');
    showExpectedMoveArrow(expectedSan);
    setWrongMessage(`Lösung: Spiele ${expectedSan} (grüner Pfeil auf dem Brett).`);
  };

  const handleResetPackProgress = () => {
    if (!activePack) return;
    const packId = activePack.id;
    const prefix = `${packId}::`;
    const ids = new Set(getPackDrills(packId).map((d) => d.id));
    setSrProgress((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((key) => {
        if (ids.has(key) || key.startsWith(prefix)) delete next[key];
      });
      return next;
    });
    setSavedSessions((prev) => {
      const next = { ...prev };
      delete next[packId];
      delete next[`${packId}::flashcards`];
      return next;
    });
    setStreak(0);
    setSessionCorrect(0);
    setSessionTotal(0);
    setSessionFailedIds([]);
    setSessionCompletedIds([]);
    setConfirmResetPack(false);
    startPackSession(packId, 'all', 'mixed', false, null, drillSubMode);
  };

  const handleImportPgn = () => {
    setPgnError('');
    try {
      const newPack = parsePgnToDrillPack(pgnInput, pgnTitle, pgnSide);
      setCustomPacks((prev) => [newPack, ...prev]);
      setShowPgnModal(false);
      setPgnTitle('');
      setPgnInput('');
    } catch (e) {
      setPgnError(e.message || 'Fehler beim Einlesen der PGN.');
    }
  };

  const handleAddLineToActivePack = () => {
    if (!activePack) return;
    const raw = (lineAddMoves || '').trim();
    if (!raw) { setLineAddErr('Bitte Zugfolge eingeben (z. B. 1. e4 c5 2. Nf3 d6 3. d4 cxd4).'); return; }
    const g = new Chess();
    try { g.loadPgn(raw); } catch {
      const tokens = raw.replace(/\d+\.\.\.?/g, ' ').split(/\s+/).filter(Boolean);
      for (const tk of tokens) {
        try { if (!g.move(tk)) { setLineAddErr(`Ungültiger Zug: ${tk}`); return; } }
        catch { setLineAddErr(`Ungültiger Zug: ${tk}`); return; }
      }
    }
    const moves = g.history();
    if (moves.length < 3) { setLineAddErr('Mindestens 3 Halbzüge benötigt.'); return; }
    const newLine = { kind: 'sideline', label: (lineAddLabel || '').trim() || `Eigene Linie (${moves.slice(-2).join(' ')})`, note: (lineAddNote || '').trim() || 'Eigene gespeicherte Variante.', moves };
    setCustomPacks((prev) => {
      if (prev.some((p) => p.id === activePack.id)) {
        return prev.map((p) => (p.id === activePack.id ? { ...p, lines: [newLine, ...(p.lines || [])] } : p));
      }
      return [{ id: `custom-ext-${activePack.id}`, name: `${activePack.name} (Eigene Ergänzungen)`, eco: activePack.eco || 'MY', side: activePack.side, isCustom: true, minDeviationPly: activePack.side === 'white' ? 1 : 2, description: `Deine eigenen Nebenvarianten zu ${activePack.name}.`, lines: [newLine] }, ...prev];
    });
    setLineAddMoves(''); setLineAddLabel(''); setLineAddNote(''); setLineAddErr(''); setLineAddOpen(false);
  };

  const handleDeleteCustomPack = (packId) => {
    const prefix = `${packId}::`;
    setCustomPacks((prev) => prev.filter((p) => p.id !== packId));
    setEngineExtrasByPack((prev) => {
      const next = { ...prev };
      delete next[packId];
      return next;
    });
    setSrProgress((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(prefix)) delete next[k];
      });
      return next;
    });
    setSavedSessions((prev) => {
      const next = { ...prev };
      delete next[packId];
      delete next[`${packId}::flashcards`];
      return next;
    });
    if (selectedPackId === packId) setSelectedPackId(null);
  };

  const combinedSquareStyles = useMemo(() => {
    const out = { ...lastMoveSquares, ...optionSquares };
    if (hintSquare) {
      out[hintSquare] = {
        backgroundColor: 'rgba(250, 204, 21, 0.55)',
        boxShadow: 'inset 0 0 0 3px rgba(234, 179, 8, 0.95)'
      };
    }
    return out;
  }, [lastMoveSquares, optionSquares, hintSquare]);

  const drillArrows = useMemo(() => {
    const arrows = [];
    if (expectedArrow && sandboxMoves.length === 0) {
      arrows.push(expectedArrow);
    }
    if (analysisOpen && activeDrillEngineResult?.bestMove?.from && activeDrillEngineResult?.bestMove?.to) {
      const sfFrom = activeDrillEngineResult.bestMove.from;
      const sfTo = activeDrillEngineResult.bestMove.to;
      const overlapsExpected =
        arrows.length > 0 && arrows[0].startSquare === sfFrom && arrows[0].endSquare === sfTo;
      if (!overlapsExpected) {
        arrows.push({
          startSquare: sfFrom,
          endSquare: sfTo,
          color: ENGINE_ARROW_COLOR
        });
      }
    }
    return arrows;
  }, [expectedArrow, sandboxMoves.length, analysisOpen, activeDrillEngineResult]);

  const drillHandlersRef = useRef({ onDrop: null, onClick: null });
  drillHandlersRef.current.onDrop = handleDrillDrop;
  drillHandlersRef.current.onClick = handleDrillSquareClick;

  const stableDrillDrop = useMemo(
    () => (args) => drillHandlersRef.current.onDrop?.(args),
    []
  );
  const stableDrillClick = useMemo(
    () => (args) => drillHandlersRef.current.onClick?.(args),
    []
  );

  const drillBoardOptions = useMemo(
    () => ({
      position: currentDisplayFen,
      onPieceDrop: stableDrillDrop,
      onSquareClick: stableDrillClick,
      boardOrientation: drillOrientation,
      arrows: drillArrows,
      squareStyles: combinedSquareStyles,
      darkSquareStyle: boardTheme.darkSquareStyle,
      lightSquareStyle: boardTheme.lightSquareStyle,
      animationDurationInMs: 160
    }),
    [currentDisplayFen, stableDrillDrop, stableDrillClick, drillOrientation, drillArrows, combinedSquareStyles, boardTheme]
  );

  const drillEvalWhitePercent = useMemo(() => {
    if (!activeDrillEngineResult) return 50;
    if (activeDrillEngineResult.mateIn !== null) return activeDrillEngineResult.mateIn >= 0 ? 100 : 0;
    const clamped = Math.max(-8, Math.min(8, activeDrillEngineResult.evalScore));
    return Math.round(50 + (clamped / 8) * 46);
  }, [activeDrillEngineResult]);

  const drillFormattedEval = useMemo(() => {
    if (!activeDrillEngineResult) return '…';
    if (activeDrillEngineResult.mateIn !== null) return `M${Math.abs(activeDrillEngineResult.mateIn)}`;
    return `${activeDrillEngineResult.evalScore > 0 ? '+' : ''}${activeDrillEngineResult.evalScore.toFixed(1)}`;
  }, [activeDrillEngineResult]);

  const filteredPackList = useMemo(() => {
    const q = packSearch.trim().toLowerCase();
    const favSet = new Set(favoritePackIds);
    const matched = allPacks.filter((p) => {
      if (sideFilter === 'favorites') {
        if (!favSet.has(p.id) && !p.id.startsWith('fav-mixed-')) return false;
      } else if (sideFilter !== 'all' && p.side !== sideFilter) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.eco.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
    // Angepinnte Favoriten immer ganz nach oben sortieren!
    return matched.sort((a, b) => (favSet.has(b.id) ? 1 : 0) - (favSet.has(a.id) ? 1 : 0));
  }, [allPacks, sideFilter, packSearch, favoritePackIds]);

  const getKindBadge = (kind) => {
    if (kind === 'main') return { text: 'Hauptvariante', cls: 'bg-emerald-950/70 text-emerald-300 border-emerald-700/60' };
    if (kind === 'sideline') return { text: 'Sideline', cls: 'bg-blue-950/70 text-blue-300 border-blue-700/60' };
    if (kind === 'trap') return { text: 'Falle / Widerlegung', cls: 'bg-red-950/70 text-red-300 border-red-700/60' };
    return { text: 'Komischer Zug', cls: 'bg-purple-950/70 text-purple-300 border-purple-700/60' };
  };

  const userMovesDone = activeDrill ? Math.floor(stepCursor / 2) + (drillPhase === 'complete' ? 1 : 0) : 0;
  const accuracy = sessionTotal > 0 ? Math.round((sessionCorrect / sessionTotal) * 100) : 100;

  if (!activePack) {
    return (
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-6 space-y-6">
        <div className="salon-panel border border-amber-900/25 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[11px] font-bold">
              <Target className="w-3.5 h-3.5" />
              <span>ChessPrep-Abfragemodus • 32 Repertoires • Active Recall & Spaced Repetition</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Wähle eine Eröffnung zum Abfragen
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 max-w-2xl">
              {drillSubMode === 'flashcards'
                ? 'Einzelstellungs-Modus (Flashcards): Jede einzelne Repertoire-Stellung wird als schnelle 1-Zug-Aufgabe ohne Wiederholungen abgefragt (65–154 Stellungen pro Eröffnung).'
                : 'Ketten-Modus (1–5 Züge): Der Computer spielt bis zu jeder Varianten-Abzweigung und prüft ganze Zugfolgen am Stück (25–50 Abfragen pro Eröffnung).'}
            </p>
          </div>
          <button
            onClick={() => setShowPgnModal(true)}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 cursor-pointer flex-shrink-0"
          >
            <Upload className="w-4 h-4" />
            <span>Eigene PGN importieren</span>
          </button>
        </div>

        {/* Unter-Reiter: Ketten-Abfrage vs. Einzelstellungen (Flashcards) */}
        <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 shadow-lg">
          <button
            onClick={() => switchDrillSubMode('chains')}
            className={`px-4 py-3 rounded-xl text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
              drillSubMode === 'chains'
                ? 'bg-emerald-500 text-stone-950 shadow-md shadow-emerald-500/20'
                : 'bg-transparent text-stone-300 hover:bg-stone-800/80'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <GitBranch className="w-4 h-4 flex-shrink-0" />
              <div>
                <div className="text-xs sm:text-sm font-extrabold">Ketten-Abfrage (1–5 Züge)</div>
                <div className={`text-[11px] ${drillSubMode === 'chains' ? 'text-stone-900/80' : 'text-stone-400'}`}>
                  Ganze Varianten-Abschnitte am Stück trainieren
                </div>
              </div>
            </div>
            <span
              className={`text-[11px] font-mono font-extrabold px-2 py-0.5 rounded-lg flex-shrink-0 ${
                drillSubMode === 'chains' ? 'bg-stone-950/15 text-stone-950' : 'bg-stone-800 text-emerald-400'
              }`}
            >
              {totalDrillCounts.chains}
            </span>
          </button>

          <button
            onClick={() => switchDrillSubMode('flashcards')}
            className={`px-4 py-3 rounded-xl text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
              drillSubMode === 'flashcards'
                ? 'bg-cyan-400 text-stone-950 shadow-md shadow-cyan-400/20'
                : 'bg-transparent text-stone-300 hover:bg-stone-800/80'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <Zap className="w-4 h-4 flex-shrink-0" />
              <div>
                <div className="text-xs sm:text-sm font-extrabold">Einzelstellungen (Flashcards)</div>
                <div className={`text-[11px] ${drillSubMode === 'flashcards' ? 'text-stone-900/80' : 'text-stone-400'}`}>
                  Jede kritische Stellung als schnelle 1-Zug-Frage
                </div>
              </div>
            </div>
            <span
              className={`text-[11px] font-mono font-extrabold px-2 py-0.5 rounded-lg flex-shrink-0 ${
                drillSubMode === 'flashcards' ? 'bg-stone-950/15 text-stone-950' : 'bg-stone-800 text-cyan-300'
              }`}
            >
              {totalDrillCounts.flashcards}
            </span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Alle Farben' },
              { id: 'favorites', label: `★ Mein Repertoire (${favoritePackIds.length})` },
              { id: 'white', label: 'Weiß' },
              { id: 'black', label: 'Schwarz' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setSideFilter(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  sideFilter === item.id
                    ? 'bg-emerald-500 text-stone-950 shadow-md shadow-emerald-500/20'
                    : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={packSearch}
              onChange={(e) => setPackSearch(e.target.value)}
              placeholder="Eröffnung oder ECO suchen..."
              className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-10 pr-4 py-2 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPackList.map((pack) => {
            const st = getPackStats(pack.id, drillSubMode);
            const otherCount = getPackCountFast(pack, drillSubMode === 'flashcards' ? 'chains' : 'flashcards');
            const pct = st.total > 0 ? Math.round((st.mastered / st.total) * 100) : 0;
            const savedSummary = getSavedSessionSummary(pack.id, drillSubMode);
            const canResume = Boolean(savedSummary && savedSummary.hasProgress && !savedSummary.sessionDone);
            return (
              <div
                key={pack.id}
                onClick={() =>
                  canResume
                    ? resumePackSession(pack.id)
                    : startPackSession(pack.id, 'all', 'mixed', false)
                }
                className="salon-card border border-stone-800/90 hover:border-amber-500/50 hover:-translate-y-0.5 rounded-2xl p-5 flex flex-col justify-between space-y-4 transition-all duration-200 cursor-pointer group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-stone-950 text-amber-400 border border-stone-800">
                        {pack.eco}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                          pack.side === 'white'
                            ? 'bg-stone-200 text-stone-950 border-white'
                            : 'bg-stone-950 text-stone-200 border-stone-600'
                        }`}
                      >
                        {pack.side === 'white' ? 'Weiß' : 'Schwarz'}
                      </span>
                      {canResume && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded border bg-cyan-950/80 text-cyan-300 border-cyan-700/60">
                          Stand #{savedSummary.clampedIdx + 1}/{savedSummary.validQueue.length}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleFavoritePack(pack.id); }}
                        className={`p-1 rounded-lg border transition cursor-pointer ${
                          favoritePackIds.includes(pack.id)
                            ? 'bg-amber-500/20 border-amber-400/60 text-amber-300'
                            : 'bg-stone-900 border-stone-800 text-stone-500 hover:text-amber-300'
                        }`}
                        title={
                          favoritePackIds.includes(pack.id)
                            ? 'Aus Mein Repertoire entfernen'
                            : 'Zu Mein Repertoire (Favoriten) hinzufügen'
                        }
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            favoritePackIds.includes(pack.id) ? 'fill-amber-400' : ''
                          }`}
                        />
                      </button>
                      {pack.isCustom && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleExportCustomPackPgn(pack); }}
                          className="p-1 rounded-lg bg-stone-800 hover:bg-sky-950 text-stone-400 hover:text-sky-300 cursor-pointer"
                          title="Paket als .pgn exportieren"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {pack.isCustom && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDeleteCustomPack(pack.id); }}
                          className="p-1 rounded-lg bg-stone-800 hover:bg-red-950 text-stone-400 hover:text-red-300 cursor-pointer"
                          title="Importiertes Paket löschen"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <h3 className="text-base font-extrabold text-white leading-snug">{pack.name}</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">{pack.description}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-bold gap-2">
                    <span className="text-stone-200">
                      {st.total} {drillSubMode === 'flashcards' ? 'Einzelstellungen' : 'Ketten-Abfragen'}
                      <span className="text-stone-500 font-normal">
                        {' '}• {otherCount} {drillSubMode === 'flashcards' ? 'Ketten' : 'Flashcards'}
                      </span>
                    </span>
                    <span className="text-emerald-400 flex-shrink-0">{st.mastered} ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-stone-400">
                    <span className="flex items-center gap-1.5">
                      <span>Fällig: <strong className="text-amber-400">{st.due}</strong></span>
                      {st.rusty > 0 && <span className="px-1.5 py-0.5 rounded bg-orange-950/70 border border-orange-500/40 text-orange-300 text-[10px] font-bold">{st.rusty} eingerostet</span>}
                    </span>
                    <span>Nicht erfolgreich: <strong className="text-red-400">{st.errors}</strong></span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (canResume) resumePackSession(pack.id);
                          else startPackSession(pack.id, 'all', 'mixed', false);
                        }}
                        className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-xs flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>
                          {canResume
                            ? `Fortsetzen (#${savedSummary.clampedIdx + 1}/${savedSummary.validQueue.length})`
                            : drillSubMode === 'flashcards'
                            ? 'Flashcards starten'
                            : 'Abfrage starten'}
                        </span>
                      </button>
                      {canResume && (
                        <button
                          onClick={(e) => { e.stopPropagation(); startPackSession(pack.id, 'all', 'mixed', false); }}
                          className="px-3 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-300 font-bold text-xs cursor-pointer"
                          title="Neue Runde ab Aufgabe #1 starten"
                        >
                          Neu
                        </button>
                      )}
                    </div>

                    {st.errors > 0 && (
                      <button
                        onClick={(e) => { e.stopPropagation(); startUnsuccessfulRetry(pack.id, false); }}
                        className="w-full py-2 rounded-xl bg-red-950/60 hover:bg-red-900/70 border border-red-700/60 text-red-200 font-bold text-xs flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-red-400" />
                        <span>Nicht erfolgreiche wiederholen ({st.errors})</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {showPgnModal && (
          <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-stone-900 border border-stone-700 rounded-2xl shadow-2xl w-full max-w-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-white flex items-center space-x-2">
                  <Upload className="w-5 h-5 text-amber-400" />
                  <span>Eigene PGN als Abfrage-Paket importieren</span>
                </h3>
                <button
                  onClick={() => setShowPgnModal(false)}
                  className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={pgnTitle}
                  onChange={(e) => setPgnTitle(e.target.value)}
                  placeholder="Name (z.B. Mein London)"
                  className="sm:col-span-2 bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                />
                <select
                  value={pgnSide}
                  onChange={(e) => setPgnSide(e.target.value)}
                  className="bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="white">Ich spiele Weiß</option>
                  <option value="black">Ich spiele Schwarz</option>
                </select>
              </div>
              <textarea
                rows={7}
                value={pgnInput}
                onChange={(e) => setPgnInput(e.target.value)}
                placeholder={'[Event "Variante 1"]\n1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Bg5 e6\n\n1.e4 c5 2.Nc3 Nc6 3.g3 g6'}
                className="w-full bg-stone-950 border border-stone-700 rounded-xl p-3 text-xs font-mono text-stone-100 focus:outline-none focus:border-amber-400"
              />
              {pgnError && (
                <div className="text-xs text-red-300 bg-red-950/60 border border-red-700/60 rounded-xl p-2.5">
                  {pgnError}
                </div>
              )}
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setShowPgnModal(false)}
                  className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-bold text-stone-300 cursor-pointer"
                >
                  Abbrechen
                </button>
                <button
                  onClick={handleImportPgn}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-extrabold cursor-pointer"
                >
                  Paket erstellen
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    );
  }

  const packStats = getPackStats(activePack.id);
  const badgeInfo = activeDrill ? getKindBadge(activeDrill.kind) : null;

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6">
      <div className="w-full max-w-[572px] flex flex-col items-center space-y-3">
        <div className="w-full flex items-center justify-between salon-card border border-amber-900/25 px-4 py-2.5 rounded-xl gap-2">
          <div className="flex items-center space-x-2 min-w-0">
            <span
              className={`w-3 h-3 rounded-full flex-shrink-0 ${
                analysisOpen
                  ? 'bg-cyan-400 animate-pulse'
                  : drillPhase === 'complete'
                  ? 'bg-emerald-400'
                  : drillPhase === 'wrong'
                  ? 'bg-red-500'
                  : drillPhase === 'user'
                  ? 'bg-amber-400 animate-pulse'
                  : 'bg-cyan-400'
              }`}
            ></span>
            <span className="text-xs font-extrabold text-stone-100 truncate">
              {analysisOpen
                ? sandboxMoves.length > 0
                  ? `Stockfish-Analyse (+${sandboxMoves.length} Testzug${sandboxMoves.length === 1 ? '' : 'e'})`
                  : 'Stockfish-Analyse aktiv – Züge frei testbar'
                : drillPhase === 'setup'
                ? 'Computer spielt Ausgangszüge...'
                : drillPhase === 'computer'
                ? 'Computer antwortet...'
                : drillPhase === 'complete'
                ? 'Richtig! Aufgabe gemeistert'
                : drillPhase === 'wrong'
                ? 'Falsch – spiele den grünen Pfeil'
                : activeDrill
                ? `Du bist am Zug (${userMovesDone + 1} / ${activeDrill.userMoveCount})`
                : 'Fertig'}
            </span>
          </div>
          <div className="flex items-center space-x-2 flex-shrink-0">
            {analysisOpen && (
              <span className="text-[11px] font-mono font-bold text-cyan-300 bg-stone-950 border border-cyan-800/70 px-2 py-0.5 rounded-md">
                {activeDrillEngineResult?.engineName || 'Stockfish'}: {drillFormattedEval}
              </span>
            )}
            <span className="text-[11px] font-mono font-bold text-stone-400">
              #{Math.min(queueIndex + 1, activeQueue.length)} / {activeQueue.length}
            </span>
          </div>
        </div>

        <div className="w-full flex items-stretch gap-2">
          {analysisOpen && (
            <div
              className="relative w-5 sm:w-6 rounded-xl overflow-hidden bg-stone-950 border border-amber-900/35 shadow-inner flex flex-col justify-end flex-shrink-0"
              title={`Bewertung: ${drillFormattedEval} (Weiß-Sicht)`}
            >
              <div
                className="w-full bg-[#f3ead8] transition-all duration-300"
                style={{ height: `${drillEvalWhitePercent}%` }}
              ></div>
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-amber-500/55"></div>
            </div>
          )}

          <div className="flex-1 min-w-0" ref={boardWrapRef}>
            <div
              style={{ width: boardWidth, height: boardWidth, ...boardTheme.frameStyle }}
              className={`wood-board-outer rounded-2xl p-2 sm:p-2.5 transition-all duration-300 mx-auto ${
                analysisOpen
                  ? 'ring-2 ring-cyan-400/80'
                  : drillPhase === 'complete'
                  ? 'ring-2 ring-emerald-400/85'
                  : drillPhase === 'wrong'
                  ? 'ring-2 ring-red-500/85'
                  : 'ring-1 ring-amber-400/20'
              }`}
            >
              <div className="w-full h-full rounded-lg overflow-hidden shadow-inner ring-1 ring-black/45">
                <Chessboard options={drillBoardOptions} />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full grid grid-cols-5 gap-2">
          <button
            onClick={() => activeDrill && launchDrill(activeDrill, activePack)}
            className="py-2.5 px-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-200 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Replay</span>
          </button>
          <button
            onClick={handleHint}
            disabled={!activeDrill || analysisOpen || (drillPhase !== 'user' && drillPhase !== 'wrong')}
            className="py-2.5 px-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 disabled:opacity-40 border border-stone-800 text-stone-200 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-yellow-400" />
            <span className="hidden sm:inline">Tipp</span>
          </button>
          <button
            onClick={handleRevealSolution}
            disabled={!activeDrill || analysisOpen || drillPhase === 'complete' || drillPhase === 'setup' || drillPhase === 'computer'}
            className="py-2.5 px-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 disabled:opacity-40 border border-stone-800 text-stone-200 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Lösung</span>
          </button>
          <button
            onClick={toggleDrillAnalysis}
            disabled={!activeDrill}
            className={`py-2.5 px-1.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 cursor-pointer disabled:opacity-40 ${
              analysisOpen
                ? 'bg-cyan-500 text-stone-950 border-cyan-400 shadow-md shadow-cyan-500/20'
                : 'bg-stone-900 hover:bg-stone-800 border-cyan-800/70 text-cyan-300'
            }`}
            title="Live Stockfish & Stellungsanalyse direkt hier einblenden"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Stockfish</span>
          </button>
          <button
            onClick={() => setDrillOrientation((prev) => (prev === 'white' ? 'black' : 'white'))}
            className="py-2.5 px-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-200 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
          >
            <Repeat className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">Drehen</span>
          </button>
        </div>

        {activeDrill && (
          <div className="w-full bg-stone-900/70 border border-stone-800 rounded-xl px-3.5 py-2 text-xs text-stone-300 flex items-center space-x-2 overflow-x-auto">
            <Layers className="w-4 h-4 text-stone-500 flex-shrink-0" />
            <span className="font-bold text-stone-500 flex-shrink-0">Stellung:</span>
            <div className="flex items-center space-x-1 font-mono">
              {activeDrill.setupMoves.map((san, idx) => (
                <span key={`s-${idx}`} className="whitespace-nowrap">
                  {idx % 2 === 0 && <span className="text-stone-500 mr-0.5">{Math.floor(idx / 2) + 1}.</span>}
                  <span className={idx === activeDrill.setupMoves.length - 1 ? 'text-amber-400 font-bold' : 'text-stone-300'}>
                    {san}
                  </span>
                </span>
              ))}
              {activeDrill.steps.slice(0, drillPhase === 'complete' ? activeDrill.steps.length : stepCursor).map((san, idx) => {
                const absIdx = activeDrill.setupMoves.length + idx;
                return (
                  <span key={`p-${idx}`} className="whitespace-nowrap">
                    {absIdx % 2 === 0 && <span className="text-stone-500 mr-0.5">{Math.floor(absIdx / 2) + 1}.</span>}
                    <span className={idx % 2 === 0 ? 'text-emerald-400 font-bold' : 'text-stone-300'}>{san}</span>
                  </span>
                );
              })}
              {analysisOpen && sandboxMoves.map((san, idx) => {
                const playedCount = drillPhase === 'complete' ? activeDrill.steps.length : stepCursor;
                const absIdx = activeDrill.setupMoves.length + playedCount + idx;
                return (
                  <span key={`sb-${idx}`} className="whitespace-nowrap">
                    {absIdx % 2 === 0 && <span className="text-stone-500 mr-0.5">{Math.floor(absIdx / 2) + 1}.</span>}
                    <span className="text-cyan-300 font-bold">{san}</span>
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="w-full lg:w-[480px] salon-panel text-stone-100 rounded-2xl border border-amber-900/25 overflow-hidden flex flex-col">
        <div className="p-4 sm:p-5 bg-gradient-to-br from-stone-900/95 via-amber-950/20 to-stone-950/95 border-b border-amber-900/20 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => {
                engineJobIdRef.current++;
                setIsGeneratingEngine(false);
                setEngineProgress(null);
                setAnalysisOpen(false);
                clearTimers();
                setSelectedPackId(null);
              }}
              className="text-xs font-bold text-stone-300 hover:text-white bg-stone-800 hover:bg-stone-700 px-2.5 py-1 rounded-lg border border-stone-700 flex items-center space-x-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Alle Eröffnungen</span>
            </button>
            {isGeneratingEngine ? (
              <button
                onClick={handleCancelEngineGeneration}
                className="text-[11px] font-bold bg-red-950/80 hover:bg-red-900 text-red-200 border border-red-700/60 px-2.5 py-1 rounded-lg flex items-center space-x-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>
                  {engineProgress ? `Stop (${engineProgress.done}/${engineProgress.total})` : 'Abbrechen'}
                </span>
              </button>
            ) : (
              <button
                onClick={handleExpandWeirdMoves}
                className="text-[11px] font-bold bg-purple-950/80 hover:bg-purple-900 text-purple-200 border border-purple-700/60 px-2.5 py-1 rounded-lg flex items-center space-x-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>+ Komische Züge (Engine)</span>
              </button>
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-white">{activePack.name}</h2>
              <div className="flex items-center gap-1.5">
                <button onClick={() => { setPostBookMode((v) => !v); if (!postBookMode && drillPhase === 'complete') setAnalysisOpen(true); }} className={`px-2 py-0.5 rounded-md text-[10px] font-bold border cursor-pointer ${postBookMode ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-stone-900 border-stone-700 text-stone-400 hover:text-stone-200'}`}>
                  {postBookMode ? '+2 Züge: AN' : '+2 freie Züge'}
                </button>
                <button onClick={() => { setLineAddOpen((o) => !o); setLineAddErr(''); }} className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-stone-900 hover:bg-stone-800 border border-stone-700 text-amber-300 cursor-pointer">+ Linie</button>
              </div>
            </div>
            {lineAddOpen && (
              <div className="p-2.5 rounded-xl bg-stone-950 border border-amber-700/45 space-y-1.5 text-[11px]">
                <input type="text" value={lineAddLabel} onChange={(e) => setLineAddLabel(e.target.value)} placeholder="Name der Variante (optional)" className="w-full rounded bg-stone-900 border border-stone-700 px-2 py-1 text-stone-100" />
                <input type="text" value={lineAddMoves} onChange={(e) => setLineAddMoves(e.target.value)} placeholder="Züge (z. B. 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7)" className="w-full rounded bg-stone-900 border border-stone-700 px-2 py-1 font-mono text-stone-100" />
                <input type="text" value={lineAddNote} onChange={(e) => setLineAddNote(e.target.value)} placeholder="Eigene Notiz / Idee (optional)" className="w-full rounded bg-stone-900 border border-stone-700 px-2 py-1 text-stone-100" />
                {lineAddErr && <div className="text-rose-300 font-semibold">{lineAddErr}</div>}
                <div className="flex justify-end gap-1.5">
                  <button onClick={() => setLineAddOpen(false)} className="px-2 py-1 rounded bg-stone-800 text-stone-300 cursor-pointer">Abbrechen</button>
                  <button onClick={handleAddLineToActivePack} className="px-2.5 py-1 rounded bg-amber-500 text-stone-950 font-extrabold cursor-pointer">Speichern</button>
                </div>
              </div>
            )}
            <p className="text-[11px] text-stone-400">
              {packStats.total} {drillSubMode === 'flashcards' ? 'Einzelstellungen' : 'Ketten-Abfragen'} verfügbar • {packStats.mastered} gemeistert • Du spielst{' '}
              <strong className="text-stone-200">{activePack.side === 'white' ? 'Weiß' : 'Schwarz'}</strong>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-1.5 bg-stone-950/90 p-1 rounded-xl border border-stone-800">
            <button
              onClick={() => switchDrillSubMode('chains')}
              className={`py-1.5 px-2.5 rounded-lg text-[11px] font-extrabold flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                drillSubMode === 'chains'
                  ? 'bg-emerald-500 text-stone-950 shadow'
                  : 'text-stone-300 hover:bg-stone-800'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Ketten ({getPackDrills(activePack.id, 'chains').length})</span>
            </button>
            <button
              onClick={() => switchDrillSubMode('flashcards')}
              className={`py-1.5 px-2.5 rounded-lg text-[11px] font-extrabold flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                drillSubMode === 'flashcards'
                  ? 'bg-cyan-400 text-stone-950 shadow'
                  : 'text-stone-300 hover:bg-stone-800'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Einzelstellungen ({getPackDrills(activePack.id, 'flashcards').length})</span>
            </button>
          </div>
          {engineNotice && (
            <div className="text-[11px] text-purple-200 bg-purple-950/50 border border-purple-700/50 rounded-lg px-2.5 py-1.5">
              {engineNotice}
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 border-b border-stone-800 bg-stone-950/60 divide-x divide-stone-800 text-center">
          <div className="py-2.5 px-2">
            <div className="text-[10px] uppercase tracking-wider text-stone-500 font-bold">Serie</div>
            <div className="text-sm font-extrabold text-amber-400 flex items-center justify-center space-x-1">
              <Flame className="w-3.5 h-3.5" />
              <span>{streak}</span>
            </div>
          </div>
          <div className="py-2.5 px-2">
            <div className="text-[10px] uppercase tracking-wider text-stone-500 font-bold">Treffer</div>
            <div className="text-sm font-extrabold text-emerald-400">{accuracy}%</div>
          </div>
          <div className="py-2.5 px-2">
            <div className="text-[10px] uppercase tracking-wider text-stone-500 font-bold">Fällig</div>
            <div className="text-sm font-extrabold text-cyan-400">{packStats.due}</div>
          </div>
        </div>

        <div className="p-3 border-b border-stone-800 bg-stone-900/90 space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Alle' },
              { id: 'due', label: `Fällig (${packStats.due})` },
              { id: 'errors', label: `Fehler (${packStats.errors})` },
              { id: 'weird', label: 'Komische Züge' },
              { id: 'main', label: 'Theorie' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  if (f.id === 'errors') {
                    startUnsuccessfulRetry(activePack.id, false);
                  } else {
                    startPackSession(activePack.id, f.id, lengthFilter, false);
                  }
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                  drillFilter === f.id
                    ? f.id === 'errors'
                      ? 'bg-red-500 text-white'
                      : 'bg-emerald-500 text-stone-950'
                    : f.id === 'errors' && packStats.errors > 0
                    ? 'bg-red-950/70 text-red-200 border border-red-700/60 hover:bg-red-900/70'
                    : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2 text-[11px]">
            {drillSubMode === 'flashcards' ? (
              <span className="text-cyan-300/90 font-bold flex items-center space-x-1">
                <Zap className="w-3 h-3" />
                <span>Flashcards • 1 Zug pro Stellung</span>
              </span>
            ) : (
              <div className="flex items-center space-x-1.5">
                <span className="text-stone-500 font-bold">Tiefe:</span>
                {[
                  { id: 'mixed', label: '1–5' },
                  { id: 'short', label: '1–2' },
                  { id: 'long', label: '3–5' }
                ].map((len) => (
                  <button
                    key={len.id}
                    onClick={() => {
                      setLengthFilter(len.id);
                      startPackSession(activePack.id, drillFilter, len.id, false);
                    }}
                    className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                      lengthFilter === len.id
                        ? 'bg-amber-500 text-stone-950'
                        : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                    }`}
                  >
                    {len.label} Züge
                  </button>
                ))}
              </div>
            )}
            <button
              onClick={() => startPackSession(activePack.id, drillFilter, lengthFilter, true)}
              className="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold flex items-center space-x-1 cursor-pointer"
              title="Zufällige Reihenfolge"
            >
              <Shuffle className="w-3 h-3" />
              <span>Mischen</span>
            </button>
          </div>
          {filterFallbackNotice && (
            <div className="text-[11px] text-amber-200 bg-amber-950/50 border border-amber-700/50 rounded-lg px-2.5 py-1.5">
              {filterFallbackNotice}
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 space-y-4 flex-1">
          {sessionDone ? (
            (() => {
              const allPackDrills = getPackDrills(activePack.id);
              const drillById = new Map(allPackDrills.map((d) => [d.id, d]));
              const retryIds = Array.from(
                new Set([
                  ...sessionFailedIds,
                  ...allPackDrills.filter((d) => isDrillUnsuccessful(srProgress[d.id])).map((d) => d.id)
                ])
              ).filter((id) => drillById.has(id));
              const retryDrills = retryIds.map((id) => drillById.get(id)).filter(Boolean);

              return (
                <div className="bg-emerald-950/40 border border-emerald-600/60 rounded-2xl p-5 text-center space-y-3.5">
                  <Trophy className="w-10 h-10 text-amber-400 mx-auto" />
                  <h3 className="text-lg font-extrabold text-white">Runde abgeschlossen!</h3>
                  <p className="text-xs text-stone-300">
                    Trefferquote in dieser Sitzung: <strong className="text-emerald-400">{accuracy}%</strong> ({sessionCorrect} / {sessionTotal} fehlerfrei).
                  </p>

                  {retryDrills.length > 0 ? (
                    <div className="bg-red-950/50 border border-red-700/60 rounded-xl p-3 text-left space-y-2">
                      <div className="text-[11px] font-extrabold text-red-300 flex items-center space-x-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                        <span>{retryDrills.length} nicht erfolgreiche Abfrage{retryDrills.length === 1 ? '' : 'n'} zum Wiederholen:</span>
                      </div>
                      <ul className="space-y-1 text-[11px] text-red-100 max-h-32 overflow-y-auto">
                        {retryDrills.slice(0, 6).map((d) => (
                          <li key={d.id} className="truncate">• {d.label}</li>
                        ))}
                        {retryDrills.length > 6 && (
                          <li className="text-red-300/80 italic">… und {retryDrills.length - 6} weitere</li>
                        )}
                      </ul>
                    </div>
                  ) : (
                    <div className="bg-emerald-950/60 border border-emerald-700/60 rounded-xl p-2.5 text-xs font-bold text-emerald-300">
                      Alle Abfragen in diesem Paket ohne offene Fehler gemeistert!
                    </div>
                  )}

                  <div className="flex flex-wrap justify-center gap-2 pt-1">
                    {retryDrills.length > 0 && (
                      <button
                        onClick={() => startUnsuccessfulRetry(activePack.id, true)}
                        className="px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-white font-extrabold text-xs flex items-center space-x-1.5 cursor-pointer shadow-md shadow-red-500/20"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Nicht erfolgreiche wiederholen ({retryDrills.length})</span>
                      </button>
                    )}
                    <button
                      onClick={() => startPackSession(activePack.id, 'all', 'mixed', false)}
                      className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-xs cursor-pointer"
                    >
                      Alle neu starten
                    </button>
                    <button
                      onClick={() => startPackSession(activePack.id, 'all', 'mixed', true)}
                      className="px-3.5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-100 font-bold text-xs cursor-pointer"
                    >
                      Neu mischen
                    </button>
                  </div>
                </div>
              );
            })()
          ) : activeDrill ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                {badgeInfo && (
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded border ${badgeInfo.cls}`}>
                    {badgeInfo.text}
                  </span>
                )}
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded border bg-stone-800 text-stone-300 border-stone-700">
                  {activeDrill.userMoveCount} {activeDrill.userMoveCount === 1 ? 'Zug' : 'Züge'} zu finden
                </span>
                {activeDrill.sourceTag === 'engine' && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded border bg-cyan-950/70 text-cyan-300 border-cyan-700/60">
                    Engine-geprüft
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-base font-extrabold text-white">{activeDrill.label}</h3>
                <p className="text-xs text-stone-300 mt-1">
                  {activeDrill.lastSetupMove
                    ? `Der Computer hat zuletzt ${activeDrill.lastSetupMove} gespielt. Finde die einzige korrekte Repertoire-Antwort!`
                    : 'Finde den ersten Zug deines Repertoires!'}
                </p>
              </div>

              {drillPhase === 'wrong' && wrongMessage && (
                <div className="bg-red-950/60 border border-red-600/70 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-start space-x-2 text-xs text-red-200 font-bold">
                    <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <span>{wrongMessage}</span>
                  </div>
                  <p className="text-xs text-stone-200 leading-relaxed">{activeDrill.note}</p>
                </div>
              )}

              {drillPhase === 'complete' && (
                <div className="bg-emerald-950/50 border border-emerald-600/70 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-center space-x-2 text-xs text-emerald-300 font-extrabold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{hadMistakeOnCurrent ? 'Gelöst! (Kommt bald zur Wiederholung)' : 'Perfekt! Sofort gemeistert!'}</span>
                  </div>
                  <p className="text-xs text-stone-200 leading-relaxed">{activeDrill.note}</p>
                </div>
              )}

              {drillPhase === 'user' && !wrongMessage && (
                <div className="bg-stone-800/50 border border-stone-700/70 rounded-xl p-3.5 text-xs text-stone-300 flex items-center space-x-2">
                  <Target className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>
                    Ziehe deine Figur auf dem Brett ({activeDrill.userMoveCount === 1 ? '1 Zug' : `noch ${activeDrill.userMoveCount - userMovesDone} von ${activeDrill.userMoveCount} Zügen`}).
                  </span>
                </div>
              )}

              {analysisOpen && (
                <div className="bg-gradient-to-br from-cyan-950/50 to-stone-900 border border-cyan-700/60 rounded-xl p-3.5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center space-x-1.5 text-xs font-extrabold text-cyan-300">
                      <Cpu className="w-4 h-4 text-cyan-400" />
                      <span>
                        {activeDrillEngineResult?.engineName || (stockfishStatus === 'ready' ? 'Stockfish' : 'Offline-Engine')}
                        {activeDrillEngineResult?.depth ? ` (Tiefe ${activeDrillEngineResult.depth})` : ' rechnet…'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      {isOffline && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                          Offline
                        </span>
                      )}
                      <span className="text-xs font-mono font-extrabold bg-stone-950 text-cyan-300 border border-cyan-700/80 px-2 py-0.5 rounded">
                        {drillFormattedEval}
                      </span>
                    </div>
                  </div>

                  {activeDrillEngineResult?.bestMove && (
                    <button
                      onClick={() => makeSandboxMove(activeDrillEngineResult.bestMove.san)}
                      className="w-full py-2 px-3 rounded-lg bg-cyan-900/50 hover:bg-cyan-800/60 border border-cyan-600/60 flex items-center justify-between transition-all cursor-pointer"
                      title="Diesen Stockfish-Zug direkt auf dem Brett ausprobieren"
                    >
                      <span className="flex items-center space-x-1.5 text-xs font-bold text-cyan-200">
                        <Zap className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Bester Zug (zum Testen klicken):</span>
                      </span>
                      <span className="font-mono font-extrabold text-xs bg-stone-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-700">
                        {activeDrillEngineResult.bestMove.san}
                      </span>
                    </button>
                  )}

                  {activeDrillEngineResult?.pvSan && activeDrillEngineResult.pvSan.length > 1 && (
                    <div className="bg-stone-950/70 border border-stone-800 rounded-lg px-2.5 py-2 text-[11px] text-stone-300">
                      <span className="font-bold text-cyan-400 mr-1.5">Hauptvariante:</span>
                      <span className="font-mono">{activeDrillEngineResult.pvSan.join(' ')}</span>
                    </div>
                  )}

                  {drillPrincipleAnalysis && (
                    <div className="space-y-2 text-xs">
                      <div className="bg-stone-950/60 border border-stone-800 rounded-lg p-2.5 space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1">
                          <Activity className="w-3 h-3" />
                          <span>Warum funktioniert dieser Zug?</span>
                        </div>
                        <ul className="space-y-1 text-stone-200 text-[11px] leading-relaxed">
                          {drillPrincipleAnalysis.strategicInsights.map((tip, i) => (
                            <li key={`di-${i}`} className="flex items-start space-x-1.5">
                              <span className="text-amber-400 font-bold">•</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                          {drillPrincipleAnalysis.tacticalWarnings.slice(1).map((w, i) => (
                            <li key={`dw-${i}`} className="flex items-start space-x-1.5 text-amber-100">
                              <span className="text-amber-400 font-bold">→</span>
                              <span>{w}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="text-[10px] text-stone-400 pt-1 border-t border-stone-800/80">
                          {drillPrincipleAnalysis.pawnStructureSummary}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex items-center space-x-1.5">
                      <button
                        onClick={handleSandboxUndo}
                        disabled={sandboxMoves.length === 0}
                        className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-40 border border-stone-700 text-[11px] font-bold text-stone-200 flex items-center space-x-1 cursor-pointer"
                      >
                        <Undo2 className="w-3 h-3 text-amber-400" />
                        <span>Zug zurück</span>
                      </button>
                      {sandboxMoves.length > 0 && (
                        <button
                          onClick={handleSandboxReset}
                          className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-[11px] font-bold text-stone-200 cursor-pointer"
                        >
                          Ausgangsstellung
                        </button>
                      )}
                    </div>
                    <button
                      onClick={() => onJumpToExplore(activeDrillHistoryForAnalysis, activeDrill.baseFen)}
                      className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-[11px] font-bold text-amber-300 flex items-center space-x-1 cursor-pointer"
                      title="Im großen Theorie- & Enzyklopädie-Tab öffnen"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>Im Theorie-Tab</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <label className="flex items-center space-x-2 text-[11px] text-stone-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={autoAdvance}
                    onChange={(e) => setAutoAdvance(e.target.checked)}
                    className="rounded border-stone-600 bg-stone-800 text-emerald-500"
                  />
                  <span>Auto-Weiter bei Richtig</span>
                </label>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={toggleDrillAnalysis}
                    className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center space-x-1 cursor-pointer ${
                      analysisOpen
                        ? 'bg-cyan-500 text-stone-950 border-cyan-400'
                        : 'bg-stone-800 hover:bg-stone-700 border-cyan-800/70 text-cyan-300'
                    }`}
                    title="Stockfish-Bewertung & freie Analyse direkt im Abfrage-Modus ein-/ausblenden"
                  >
                    <Cpu className="w-3.5 h-3.5" />
                    <span>{analysisOpen ? 'Analyse schließen' : 'Stockfish & Analyse'}</span>
                  </button>
                  <button
                    onClick={goToNextDrill}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-xs flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Nächste</span>
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </>
          ) : null}

          <div className="pt-3 border-t border-stone-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="text-emerald-400/90 font-semibold flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Fortschritt gespeichert ({sessionCompletedIds.length}/{activeQueue.length} erledigt)</span>
            </span>
            {confirmResetPack ? (
              <div className="flex items-center space-x-2">
                <span className="text-red-300 font-bold">Sicher?</span>
                <button
                  onClick={handleResetPackProgress}
                  className="px-2 py-0.5 rounded bg-red-600 text-white font-bold cursor-pointer"
                >
                  Ja
                </button>
                <button
                  onClick={() => setConfirmResetPack(false)}
                  className="px-2 py-0.5 rounded bg-stone-700 text-stone-200 font-bold cursor-pointer"
                >
                  Nein
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmResetPack(true)}
                className="text-stone-500 hover:text-red-400 font-bold cursor-pointer"
              >
                Fortschritt löschen
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default OpeningDrillView;
