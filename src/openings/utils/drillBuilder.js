import { Chess } from 'chess.js';
import { cleanFenKey } from './audioAndFen';
import { orderDrillMoves, scoreDrillMove } from '../engine/chessEngine';

export const DRILL_STORAGE_PROGRESS_KEY = 'uom_drill_progress_v1';
export const DRILL_STORAGE_CUSTOM_PACKS_KEY = 'uom_drill_custom_packs_v1';
export const DRILL_STORAGE_ENGINE_EXTRAS_KEY = 'uom_drill_engine_extras_v1';
export const DRILL_STORAGE_SESSIONS_KEY = 'uom_drill_sessions_v1';
export const DRILL_STORAGE_ACTIVE_PACK_KEY = 'uom_drill_active_pack_v1';
export const DRILL_STORAGE_SUBMODE_KEY = 'uom_drill_submode_v1';

const makeLineChess = (line) => {
  if (line && line.startFen) {
    try {
      return new Chess(line.startFen);
    } catch {
      return new Chess();
    }
  }
  return new Chess();
};

// Deterministischer Kurz-Hash für die Startstellung (verhindert ID-Kollisionen im srProgress)
const hashFenShort = (fen) => {
  let hash = 2166136261;
  for (let i = 0; i < fen.length; i++) {
    hash ^= fen.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
};

// Berechnet alle (FEN, eigener Zug)-Übergänge einer Abfrage für exakte Duplikatprüfung
const getDrillUserEdges = (drill) => {
  if (!drill || !drill.steps || drill.steps.length === 0) return [];
  let g;
  try {
    if (drill.baseFen) {
      g = new Chess(drill.baseFen);
    } else {
      g = new Chess();
    }
    for (const san of drill.setupMoves || []) {
      const res = g.move(san);
      if (!res) break;
    }
  } catch {
    return [];
  }

  const edges = [];
  for (let i = 0; i < drill.steps.length; i++) {
    const fenNow = cleanFenKey(g.fen());
    const res = (() => {
      try {
        return g.move(drill.steps[i]);
      } catch {
        return null;
      }
    })();
    if (!res) break;
    if (i % 2 === 0) {
      edges.push(`${fenNow}|${res.san}`);
    }
  }
  return edges;
};

// Entfernt exakte Dubletten, Präfix-Dopplungen sowie Abfragen, deren eigene Züge
// bereits vollständig in anderen Abfragen abgefragt werden.
export const dedupeDrills = (drillList) => {
  const exactSeen = new Set();
  const candidates = [];

  for (const d of drillList) {
    const fenKey = d.startFen ? cleanFenKey(d.startFen) : '';
    const steps = d.steps || [];
    const exactKey = `${fenKey}|${steps.join(',')}`;
    if (exactSeen.has(exactKey)) continue;
    exactSeen.add(exactKey);
    candidates.push({ drill: d, edges: getDrillUserEdges(d) });
  }

  const coveredEdges = new Set();
  const kept = [];

  // Längere / Haupt-Abfragen zuerst absichern, damit kürzere Teil-Dopplungen herausfallen
  const kindRank = { main: 0, sideline: 1, trap: 2, weird: 3 };
  const orderedForCover = candidates
    .map((item, origIdx) => ({ ...item, origIdx }))
    .sort((a, b) => {
      const kDiff = (kindRank[a.drill.kind] ?? 9) - (kindRank[b.drill.kind] ?? 9);
      if (kDiff !== 0) return kDiff;
      const lenDiff = (b.drill.steps?.length || 0) - (a.drill.steps?.length || 0);
      if (lenDiff !== 0) return lenDiff;
      return a.origIdx - b.origIdx;
    });

  for (const item of orderedForCover) {
    if (item.edges.length === 0) continue;
    const hasNovelMove = item.edges.some((e) => !coveredEdges.has(e));
    if (!hasNovelMove) continue;
    item.edges.forEach((e) => coveredEdges.add(e));
    kept.push(item.drill);
  }

  return kept;
};

// Sortiert Abfragen nach Eröffnungsbaum-Ähnlichkeit (DFS über gemeinsame Zug-Präfixe),
// sodass ähnliche Stellungen und Variantenfamilien direkt hintereinander abgefragt werden.
export const sortDrillsBySimilarity = (drillList) => {
  const kindRank = { main: 0, sideline: 1, trap: 2, weird: 3 };

  const createTrieNode = () => ({
    drills: [],
    children: new Map(),
    bestKind: 9,
    size: 0,
    firstIdx: Number.MAX_SAFE_INTEGER
  });

  const root = createTrieNode();

  drillList.forEach((drill, idx) => {
    const kr = kindRank[drill.kind] ?? 9;
    let node = root;
    node.size++;
    if (kr < node.bestKind) node.bestKind = kr;
    if (idx < node.firstIdx) node.firstIdx = idx;

    const path = [
      ...(drill.baseFen ? [`FEN:${drill.baseFen}`] : []),
      ...(drill.setupMoves || [])
    ];

    for (const token of path) {
      if (!node.children.has(token)) {
        node.children.set(token, createTrieNode());
      }
      node = node.children.get(token);
      node.size++;
      if (kr < node.bestKind) node.bestKind = kr;
      if (idx < node.firstIdx) node.firstIdx = idx;
    }

    node.drills.push({ idx, drill });
  });

  const ordered = [];
  const traverse = (node) => {
    const localSorted = [...node.drills].sort(
      (a, b) =>
        (kindRank[a.drill.kind] ?? 9) - (kindRank[b.drill.kind] ?? 9) ||
        (a.drill.steps?.length || 0) - (b.drill.steps?.length || 0) ||
        a.idx - b.idx
    );
    localSorted.forEach((entry) => ordered.push(entry.drill));

    const childEntries = Array.from(node.children.values()).sort(
      (a, b) => a.bestKind - b.bestKind || b.size - a.size || a.firstIdx - b.firstIdx
    );
    childEntries.forEach((child) => traverse(child));
  };

  traverse(root);
  return ordered;
};

// Extrahiert aus einem Pack eindeutige, überlappungsfreie 1-bis-5-Zug-Abfragen:
// Jeder einzelne Repertoire-Zug wird exakt einmal abgefragt (keine wiederholten Eröffnungsstämme
// und keine doppelten Teilsequenzen), sortiert nach Stellungsähnlichkeit.
export const buildDrillsForPack = (pack) => {
  const userTurnChar = pack.side === 'white' ? 'w' : 'b';
  const canonicalAnswerByFen = new Map();
  const opponentMovesByFen = new Map();
  const verifiedLines = [];

  for (const line of pack.lines) {
    const g = makeLineChess(line);
    const history = [];
    let valid = true;
    let conflict = false;

    for (let ply = 0; ply < line.moves.length; ply++) {
      const san = line.moves[ply];
      const fenBefore = cleanFenKey(g.fen());
      const turn = g.turn();

      let moved = null;
      try {
        moved = g.move(san);
      } catch {
        moved = null;
      }
      if (!moved) {
        valid = false;
        break;
      }

      if (turn === userTurnChar) {
        if (canonicalAnswerByFen.has(fenBefore) && canonicalAnswerByFen.get(fenBefore) !== moved.san) {
          conflict = true;
          break;
        }
        if (!canonicalAnswerByFen.has(fenBefore)) {
          canonicalAnswerByFen.set(fenBefore, moved.san);
        }
      } else {
        if (!opponentMovesByFen.has(fenBefore)) opponentMovesByFen.set(fenBefore, new Set());
        opponentMovesByFen.get(fenBefore).add(moved.san);
      }

      history.push({
        san: moved.san,
        from: moved.from,
        to: moved.to,
        fenBefore,
        turn
      });
    }

    if (!valid || history.length === 0) continue;
    if (conflict && history.length < 2) continue;

    verifiedLines.push({
      ...line,
      moves: history.map((h) => h.san),
      history
    });
  }

  const MAX_MOVES_PER_DRILL = 5;
  const coveredUserEdges = new Set();
  const seenDrillKeys = new Set();
  const drills = [];

  verifiedLines.forEach((lineObj) => {
    const { moves, history } = lineObj;
    const uncoveredUserPlies = [];

    for (let ply = 0; ply < history.length; ply++) {
      const h = history[ply];
      if (h.turn !== userTurnChar) continue;
      const edgeKey = `${h.fenBefore}|${h.san}`;
      if (!coveredUserEdges.has(edgeKey)) {
        uncoveredUserPlies.push(ply);
      }
    }

    if (uncoveredUserPlies.length === 0) return;

    // Zusammenhängende Abschnitte neuer Züge gruppieren (bei Zugumstellungen ggf. getrennt)
    const segments = [];
    let currentSeg = [uncoveredUserPlies[0]];
    for (let i = 1; i < uncoveredUserPlies.length; i++) {
      const ply = uncoveredUserPlies[i];
      if (ply === currentSeg[currentSeg.length - 1] + 2) {
        currentSeg.push(ply);
      } else {
        segments.push(currentSeg);
        currentSeg = [ply];
      }
    }
    segments.push(currentSeg);

    segments.forEach((seg) => {
      // Gleichmäßig in Blöcke von maximal 5 eigenen Zügen aufteilen (z.B. 6 -> 3+3 statt 5+1)
      const n = seg.length;
      const chunks = [];
      if (n <= MAX_MOVES_PER_DRILL) {
        chunks.push(seg);
      } else {
        const numChunks = Math.ceil(n / MAX_MOVES_PER_DRILL);
        const baseSize = Math.floor(n / numChunks);
        const remainder = n % numChunks;
        let offset = 0;
        for (let c = 0; c < numChunks; c++) {
          const size = baseSize + (c < remainder ? 1 : 0);
          chunks.push(seg.slice(offset, offset + size));
          offset += size;
        }
      }

      chunks.forEach((chunk, chunkIdx) => {
        const startPly = chunk[0];
        const endPly = chunk[chunk.length - 1];
        const setupMoves = moves.slice(0, startPly);
        const steps = moves.slice(startPly, endPly + 1);
        const startFen = history[startPly].fenBefore;

        const drillKey = `${startFen}|${steps.join(',')}`;
        if (seenDrillKeys.has(drillKey)) return;
        seenDrillKeys.add(drillKey);

        chunk.forEach((uPly) => {
          const h = history[uPly];
          coveredUserEdges.add(`${h.fenBefore}|${h.san}`);
        });

        const lastSetupMove = setupMoves.length > 0 ? setupMoves[setupMoves.length - 1] : null;
        const partLabel =
          chunks.length > 1 ? `${lineObj.label} (Teil ${chunkIdx + 1}/${chunks.length})` : lineObj.label;
        drills.push({
          id: `${pack.id}::${startPly}::${hashFenShort(startFen)}::${steps.join('-')}`,
          packId: pack.id,
          baseFen: lineObj.startFen || null,
          label: partLabel,
          kind: lineObj.kind || 'main',
          sourceTag: startPly <= 1 ? 'opening' : 'branch',
          note:
            lineObj.note ||
            `Korrekte Fortsetzung im Repertoire: ${steps.filter((_, i) => i % 2 === 0).join(', ')}.`,
          setupMoves,
          lastSetupMove,
          steps,
          userMoveCount: chunk.length,
          startFen
        });
      });
    });
  });

  // Zusätzlich: Einzelstellungs-Modus (Flashcards) – jede eindeutige Repertoire-Stellung als 1-Zug-Aufgabe
  const seenFlashcardEdges = new Set();
  const flashcards = [];
  verifiedLines.forEach((lineObj) => {
    const { moves, history } = lineObj;
    for (let ply = 0; ply < history.length; ply++) {
      const h = history[ply];
      if (h.turn !== userTurnChar) continue;
      const edgeKey = `${h.fenBefore}|${h.san}`;
      if (seenFlashcardEdges.has(edgeKey)) continue;
      seenFlashcardEdges.add(edgeKey);

      const setupMoves = moves.slice(0, ply);
      const lastSetupMove = setupMoves.length > 0 ? setupMoves[setupMoves.length - 1] : null;
      const moveNum = Math.floor(ply / 2) + 1;
      flashcards.push({
        id: `${pack.id}::fc::${ply}::${hashFenShort(h.fenBefore)}::${h.san}`,
        packId: pack.id,
        baseFen: lineObj.startFen || null,
        label: `${lineObj.label} (Zug ${moveNum})`,
        kind: lineObj.kind || 'main',
        sourceTag: 'flashcard',
        isFlashcard: true,
        note: lineObj.note || `Einzige richtige Repertoire-Antwort hier: ${h.san}.`,
        setupMoves,
        lastSetupMove,
        steps: [h.san],
        userMoveCount: 1,
        startFen: h.fenBefore
      });
    }
  });

  // Bereits über coveredUserEdges bzw. seenFlashcardEdges exakt dedupliziert – kein erneutes Chess-Replay nötig
  const uniqueDrills = sortDrillsBySimilarity(drills);
  const uniqueFlashcards = sortDrillsBySimilarity(flashcards);
  return { drills: uniqueDrills, flashcards: uniqueFlashcards, canonicalAnswerByFen, opponentMovesByFen };
};

// Modul-Cache für alle eingebauten Pakete (wird einmalig berechnet, kein Lag bei Tab-Wechsel)
const BUILTIN_PACKS_CACHE = new Map();
export const getBuiltPackCached = (pack) => {
  if (!pack) return { drills: [], flashcards: [], canonicalAnswerByFen: new Map(), opponentMovesByFen: new Map() };
  if (!pack.isCustom && BUILTIN_PACKS_CACHE.has(pack.id)) {
    return BUILTIN_PACKS_CACHE.get(pack.id);
  }
  const built = buildDrillsForPack(pack);
  if (!pack.isCustom) {
    BUILTIN_PACKS_CACHE.set(pack.id, built);
  }
  return built;
};

export const expandDrillsToFlashcards = (drillList) => {
  const out = [];
  const seen = new Set();
  for (const d of drillList || []) {
    if (!d || !Array.isArray(d.steps) || d.steps.length === 0) continue;
    let g;
    try {
      g = d.baseFen ? new Chess(d.baseFen) : new Chess();
      for (const san of d.setupMoves || []) {
        if (!g.move(san)) break;
      }
    } catch {
      continue;
    }

    const prefix = [...(d.setupMoves || [])];
    for (let i = 0; i < d.steps.length; i++) {
      const fenNow = cleanFenKey(g.fen());
      const san = d.steps[i];
      let res = null;
      try {
        res = g.move(san);
      } catch {
        res = null;
      }
      if (!res) break;
      if (i % 2 === 0) {
        const edgeKey = `${fenNow}|${res.san}`;
        if (!seen.has(edgeKey)) {
          seen.add(edgeKey);
          const moveNum = Math.floor(prefix.length / 2) + 1;
          out.push({
            id: `${d.packId}::fc::eng::${prefix.length}::${hashFenShort(fenNow)}::${res.san}`,
            packId: d.packId,
            baseFen: d.baseFen || null,
            label: `${d.label} (Zug ${moveNum})`,
            kind: d.kind || 'weird',
            sourceTag: 'engine-flashcard',
            isFlashcard: true,
            note: d.note || `Offline-Engine Strafzug: ${res.san}.`,
            setupMoves: [...prefix],
            lastSetupMove: prefix.length > 0 ? prefix[prefix.length - 1] : null,
            steps: [res.san],
            userMoveCount: 1,
            startFen: fenNow
          });
        }
      }
      prefix.push(res.san);
    }
  }
  return out;
};

const WEIRD_CANDIDATES_POOL = [
  'h3', 'a3', 'h4', 'a4', 'g3', 'b3', 'g4', 'b4',
  'h6', 'a6', 'h5', 'a5', 'g6', 'b6', 'g5', 'b5',
  'Qh5', 'Qf3', 'Qe2', 'Qd3', 'Qh4', 'Qf6', 'Qe7', 'Qa5',
  'Na3', 'Nh3', 'Na6', 'Nh6', 'f3', 'f4', 'f6', 'f5',
  'c3', 'd3', 'c6', 'd6', 'Ne2', 'Bd3', 'Be2', 'Be7',
  'Bd6', 'Bb5', 'Bc4', 'Bg5', 'Bf4', 'Be3', 'Kd1', 'Ke2', 'Kf1'
];

const yieldToUi = () => new Promise((resolve) => setTimeout(resolve, 0));

// Asynchroner, nicht-blockierender Offline-Generator für "Komische Züge"
export const generateEngineWeirdMoveDrillsAsync = async (
  pack,
  baseData,
  existingExtras = [],
  maxAdditionalCount = 24,
  onProgress = null,
  isCancelled = () => false
) => {
  const userTurnChar = pack.side === 'white' ? 'w' : 'b';
  const existingStartFens = new Set([
    ...baseData.drills.map((d) => cleanFenKey(d.startFen)),
    ...existingExtras.map((d) => cleanFenKey(d.startFen)),
    ...Array.from(baseData.canonicalAnswerByFen.keys())
  ]);
  for (const existing of [...baseData.drills, ...existingExtras]) {
    getDrillUserEdges(existing).forEach((edge) => {
      const fenPart = edge.split('|')[0];
      if (fenPart) existingStartFens.add(fenPart);
    });
  }
  const visitedOppPos = new Set();
  const extraDrills = [];

  const oppPositions = [];
  for (const line of pack.lines.slice(0, 14)) {
    const g = makeLineChess(line);
    const path = [];
    for (let ply = 0; ply < Math.min(line.moves.length, 9); ply++) {
      if (g.turn() !== userTurnChar && ply >= (pack.minDeviationPly ?? 2)) {
        const key = cleanFenKey(g.fen());
        if (!visitedOppPos.has(key)) {
          visitedOppPos.add(key);
          oppPositions.push({ fen: g.fen(), baseFen: line.startFen || null, setupPrefix: [...path] });
        }
      }
      const m = g.move(line.moves[ply]);
      if (!m) break;
      path.push(m.san);
    }
  }

  for (let pIdx = 0; pIdx < oppPositions.length; pIdx++) {
    if (isCancelled() || extraDrills.length >= maxAdditionalCount) break;
    const pos = oppPositions[pIdx];
    if (onProgress) {
      onProgress({ done: pIdx + 1, total: oppPositions.length, added: extraDrills.length });
    }
    await yieldToUi();
    if (isCancelled()) break;

    const gOpp = new Chess(pos.fen);
    const legalOppSet = new Set(gOpp.moves());
    const cleanOpp = cleanFenKey(pos.fen);
    const alreadyInBook = baseData.opponentMovesByFen.get(cleanOpp) || new Set();

    let addedHere = 0;
    for (const weirdSan of WEIRD_CANDIDATES_POOL) {
      if (isCancelled() || extraDrills.length >= maxAdditionalCount || addedHere >= 3) break;
      if (!legalOppSet.has(weirdSan) || alreadyInBook.has(weirdSan)) continue;

      const gAfterWeird = new Chess(pos.fen);
      const weirdRes = gAfterWeird.move(weirdSan);
      if (!weirdRes) continue;

      const fenAfterWeird = gAfterWeird.fen();
      const cleanStart = cleanFenKey(fenAfterWeird);

      if (existingStartFens.has(cleanStart) || baseData.canonicalAnswerByFen.has(cleanStart)) continue;

      const userMoves = orderDrillMoves(gAfterWeird.moves({ verbose: true }));
      if (userMoves.length < 2) continue;

      const preScored = userMoves.map((m) => ({
        san: m.san,
        isTactical: Boolean(m.captured || m.promotion || m.san.includes('+') || m.san.includes('#')),
        score: scoreDrillMove(fenAfterWeird, m.san, 0)
      }));
      preScored.sort((a, b) => b.score - a.score);

      const finalistSet = new Set();
      const finalists = [];
      for (const item of preScored) {
        if (finalists.length >= 10 && !item.isTactical) continue;
        if (finalists.length >= 14) break;
        if (finalistSet.has(item.san)) continue;
        finalistSet.add(item.san);
        finalists.push(item.san);
      }

      const scored = finalists.map((san) => ({
        san,
        score: scoreDrillMove(fenAfterWeird, san, 1)
      }));
      scored.sort((a, b) => b.score - a.score);

      const best = scored[0];
      const second = scored[1];
      if (!best || !second || best.score - second.score < 28 || best.score < 25) continue;

      const steps = [best.san];

      const gAfterBest = new Chess(fenAfterWeird);
      gAfterBest.move(best.san);
      if (!gAfterBest.isGameOver()) {
        const oppReplies = orderDrillMoves(gAfterBest.moves({ verbose: true }));
        if (oppReplies.length > 0 && oppReplies.length <= 36) {
          const fenAfterBest = gAfterBest.fen();
          let bestOppReply = oppReplies[0].san;
          let bestOppScore = -100000;
          for (let j = 0; j < oppReplies.length; j++) {
            const scOpp = scoreDrillMove(fenAfterBest, oppReplies[j].san, 0);
            if (scOpp > bestOppScore) {
              bestOppScore = scOpp;
              bestOppReply = oppReplies[j].san;
            }
          }
          gAfterBest.move(bestOppReply);
          if (!gAfterBest.isGameOver()) {
            const followUps = orderDrillMoves(gAfterBest.moves({ verbose: true }));
            if (followUps.length >= 2) {
              const fenAfterOpp = gAfterBest.fen();
              const followScored = followUps
                .map((m) => ({ san: m.san, score: scoreDrillMove(fenAfterOpp, m.san, 0) }))
                .sort((a, b) => b.score - a.score);
              const bestFollow = followScored[0];
              const secondFollow = followScored[1];
              if (
                bestFollow &&
                secondFollow &&
                bestFollow.score >= best.score - 45 &&
                bestFollow.score - secondFollow.score >= 20
              ) {
                steps.push(bestOppReply, bestFollow.san);
              }
            }
          }
        }
      }

      existingStartFens.add(cleanStart);
      const scoreCp = (best.score / 100).toFixed(1);
      extraDrills.push({
        id: `${pack.id}::eng::${hashFenShort(cleanStart)}::${weirdRes.san}::${steps.join('-')}`,
        packId: pack.id,
        baseFen: pos.baseFen,
        label: `Komischer Zug: ${weirdRes.san}`,
        kind: 'weird',
        sourceTag: 'engine',
        note: `Offline-Engine Strafzug gegen den unkonventionellen Zug ${weirdRes.san}: ${best.san} sichert klaren Vorteil (${best.score > 0 ? '+' : ''}${scoreCp} aus deiner Sicht).`,
        setupMoves: [...pos.setupPrefix, weirdRes.san],
        lastSetupMove: weirdRes.san,
        steps,
        userMoveCount: Math.ceil(steps.length / 2),
        startFen: cleanStart
      });
      addedHere++;
      await yieldToUi();
    }
  }

  return extraDrills;
};

const stripPgnCommentsAndVariations = (text) => {
  let noComments = '';
  let inBrace = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inBrace) {
      if (ch === '}') {
        inBrace = false;
        noComments += ' ';
      }
      continue;
    }
    if (ch === '{') {
      inBrace = true;
      continue;
    }
    if (ch === ';') {
      while (i < text.length && text[i] !== '\n') i++;
      noComments += ' ';
      continue;
    }
    noComments += ch;
  }

  let result = '';
  let parenDepth = 0;
  for (let i = 0; i < noComments.length; i++) {
    const ch = noComments[i];
    if (ch === '(') {
      parenDepth++;
      continue;
    }
    if (ch === ')') {
      if (parenDepth > 0) parenDepth--;
      result += ' ';
      continue;
    }
    if (parenDepth === 0) result += ch;
  }
  return result;
};

const splitPgnIntoChunks = (rawPgn) => {
  const normalized = rawPgn.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  if (/\[Event\s+"/i.test(normalized)) {
    return normalized
      .split(/(?=\[Event\s+")/i)
      .map((c) => c.trim())
      .filter(Boolean);
  }

  const byBlank = normalized.split(/\n\s*\n+/).map((c) => c.trim()).filter(Boolean);
  const chunks = [];
  for (const block of byBlank) {
    const subLines = block.split(/\n(?=\s*(?:\[|1\.(?!\d)))/);
    let buffer = '';
    for (const sl of subLines) {
      const t = sl.trim();
      if (!t) continue;
      if (t.startsWith('[')) {
        if (buffer && !buffer.trim().endsWith(']')) {
          chunks.push(buffer.trim());
          buffer = t;
        } else {
          buffer = buffer ? `${buffer}\n${t}` : t;
        }
      } else if (buffer && /\b1\.(?!\d)/.test(buffer) && /^\s*1\.(?!\d)/.test(t)) {
        chunks.push(buffer.trim());
        buffer = t;
      } else {
        buffer = buffer ? `${buffer}\n${t}` : t;
      }
    }
    if (buffer.trim()) chunks.push(buffer.trim());
  }
  return chunks;
};

export const parsePgnToDrillPack = (rawPgn, title, side) => {
  const chunks = splitPgnIntoChunks(rawPgn);
  if (chunks.length === 0) {
    throw new Error('Bitte füge mindestens eine gültige PGN-Variante ein.');
  }

  const lines = [];
  chunks.forEach((chunk, idx) => {
    const eventMatch = chunk.match(/\[Event\s+"([^"]+)"\]/i);
    const fenMatch = chunk.match(/\[FEN\s+"([^"]+)"\]/i);
    const startFen = fenMatch ? fenMatch[1].trim() : null;

    let g;
    if (startFen) {
      try {
        g = new Chess(startFen);
      } catch {
        return;
      }
    } else {
      g = new Chess();
    }

    const withoutHeaders = chunk.replace(/\[[^\]]*\]/g, ' ');
    const stripped = stripPgnCommentsAndVariations(withoutHeaders)
      .replace(/\$\d+/g, ' ')
      .replace(/\b(1-0|0-1|1\/2-1\/2|\*)\b/g, ' ')
      .replace(/…/g, '...')
      .replace(/\d+\.(\.\.)?/g, ' ');

    const tokens = stripped
      .split(/\s+/)
      .filter(Boolean)
      .map((t) => t.replace(/[!?]+$/g, '').replace(/^0-0-0$/, 'O-O-O').replace(/^0-0$/, 'O-O'));

    const validMoves = [];
    for (const san of tokens) {
      try {
        const res = g.move(san);
        if (res) validMoves.push(res.san);
        else break;
      } catch {
        break;
      }
    }

    if (validMoves.length >= 1) {
      lines.push({
        kind: idx === 0 ? 'main' : 'sideline',
        startFen,
        label: eventMatch ? eventMatch[1] : `Import-Variante #${idx + 1}`,
        note: `Importiert aus deiner PGN-Studie: ${validMoves.slice(0, 8).join(' ')}.`,
        moves: validMoves
      });
    }
  });

  if (lines.length === 0) {
    throw new Error('Es konnten keine gültigen Schachzüge erkannt werden.');
  }

  return {
    id: `custom-${Date.now()}`,
    name: title.trim() || 'Eigene PGN-Abfrage',
    eco: 'PGN',
    side,
    isCustom: true,
    minDeviationPly: side === 'white' ? 1 : 2,
    description: `${lines.length} importierte Variante(n) – wird dauerhaft in deinem Browser gespeichert.`,
    lines
  };
};

export const isDrillUnsuccessful = (rec) => {
  if (!rec) return false;
  if (rec.lastOutcome === 'failed') return true;
  return (rec.errors || 0) > 0 && !rec.mastered;
};

export const updateDrillSr = (prevRecord, hadMistake) => {
  const now = Date.now();
  const prev = prevRecord || {
    reps: 0,
    intervalDays: 0,
    errors: 0,
    mastered: false,
    dueAt: 0,
    lastOutcome: null
  };
  if (hadMistake) {
    return {
      reps: 0,
      intervalDays: 0,
      errors: (prev.errors || 0) + 1,
      mastered: false,
      lastOutcome: 'failed',
      lastPracticedAt: now,
      dueAt: now + 2 * 60 * 1000
    };
  }
  const nextReps = (prev.reps || 0) + 1;
  const nextInterval = nextReps === 1 ? 1 : nextReps === 2 ? 3 : Math.min(30, Math.round((prev.intervalDays || 3) * 2));
  return {
    reps: nextReps,
    intervalDays: nextInterval,
    errors: prev.errors || 0,
    mastered: nextReps >= 1,
    lastOutcome: 'passed',
    lastPracticedAt: now,
    dueAt: now + nextInterval * 24 * 60 * 60 * 1000
  };
};
