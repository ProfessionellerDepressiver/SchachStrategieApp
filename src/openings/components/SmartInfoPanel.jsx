import React, { useState, useEffect, memo } from 'react';
import { queryLichessExplorer } from '../../utils/lichessExplorer';
import { BookOpen, GitBranch, Crosshair, Trophy, ChevronRight, ChevronLeft, AlertTriangle, CheckCircle2, Info, Award, Palette, Cpu, Activity, Zap, Globe, ChevronDown, ChevronUp } from 'lucide-react';
import { MASTER_GAMES_DB } from '../data/theoryData';
import { THEORY_ARROW_COLORS } from '../utils/audioAndFen';
import { getReputationBadgeStyle, formatEngineEval } from '../utils/uiHelpers';

const VERDICT_TONE_STYLES = {
  danger: 'bg-red-950/70 text-red-300 border-red-700/70',
  warn: 'bg-amber-950/70 text-amber-300 border-amber-700/70',
  default: 'bg-cyan-950/70 text-cyan-300 border-cyan-700/70'
};

const REPUTATION_HIGHLIGHT_REGEX = /fragwürdig|widerlegt|zweifelhaft|offbeat|passiv/i;

const STATIC_ARROW_LEGEND = [
  { dotClass: 'bg-red-500', labelClass: 'text-red-400', label: 'Roter Pfeil', description: 'Historischer Zug der aktiven Meisterpartie' },
  { dotClass: 'bg-cyan-400', labelClass: 'text-cyan-400', label: 'Türkiser Pfeil', isEngine: true },
  { dotClass: 'bg-emerald-500', labelClass: 'text-emerald-400', label: 'Grüner Pfeil', description: 'Hauptvariante / Buchzug #1' },
  { dotClass: 'bg-blue-500', labelClass: 'text-blue-400', label: 'Blauer Pfeil', description: 'Alternative #2' },
  { dotClass: 'bg-orange-500', labelClass: 'text-orange-400', label: 'Oranger Pfeil', description: 'Alternative #3' },
  { dotClass: 'bg-purple-500', labelClass: 'text-purple-400', label: 'Violetter Pfeil', description: 'Alternative #4+ / Sideline' }
];

const SmartInfoPanel = memo(({
  currentNode,
  moveHistory,
  fen,
  activeMasterGame,
  masterGameIndex,
  masterMoveNotice,
  onSelectMasterGame,
  onNextMasterMove,
  onPrevMasterMove,
  onStopMasterGame,
  onJumpToMove,
  engineResult,
  stockfishStatus,
  isOffline,
  principleAnalysis
}) => {
  const [activeTab, setActiveTab] = useState('explanation');
  const [explorerOpen, setExplorerOpen] = useState(false);
  const [explorerDb, setExplorerDb] = useState('masters');
  const [explorerData, setExplorerData] = useState(null);
  const [explorerLoading, setExplorerLoading] = useState(false);

  useEffect(() => {
    if (!explorerOpen || isOffline) return undefined;
    const ctrl = new AbortController();
    let active = true;
    setExplorerLoading(true);
    queryLichessExplorer(fen, explorerDb, ctrl.signal).then((res) => {
      if (active) { setExplorerData(res); setExplorerLoading(false); }
    });
    return () => { active = false; ctrl.abort(); };
  }, [explorerOpen, explorerDb, fen, isOffline]);

  const data = currentNode?.encyclopediaData;
  const availableMoves = Object.keys(currentNode?.children || {});
  const isOutOfBook = !data && availableMoves.length === 0;
  const transpositionHint = data?.relatedOpenings || (moveHistory?.length >= 4 && data?.name && data?.eco ? `ECO ${data.eco} • ${availableMoves.length} Theorie-Fortsetzungen` : null);
  const isMasterFinished = activeMasterGame && masterGameIndex >= activeMasterGame.moves.length;
  const currentMasterComment = activeMasterGame?.comments?.[masterGameIndex];
  const engineEvalLabel = formatEngineEval(engineResult, '…');
  const verdictToneClass = VERDICT_TONE_STYLES[principleAnalysis?.verdictTone] || VERDICT_TONE_STYLES.default;

  const tabs = [
    { id: 'explanation', label: 'Analyse', Icon: BookOpen, activeClass: 'text-amber-400 border-b-2 border-amber-400 bg-stone-800/40' },
    { id: 'arrows', label: `Varianten (${availableMoves.length})`, Icon: GitBranch, activeClass: 'text-emerald-400 border-b-2 border-emerald-400 bg-stone-800/40' },
    { id: 'games', label: 'Partien', Icon: Trophy, activeClass: 'text-red-400 border-b-2 border-red-400 bg-stone-800/40', showDot: Boolean(activeMasterGame) }
  ];

  return (
    <div className="salon-panel text-stone-100 rounded-2xl border border-amber-900/25 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-br from-stone-900/95 via-amber-950/20 to-stone-950/95 border-b border-amber-900/20">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center space-x-2">
            <span className={`w-2.5 h-2.5 rounded-full ${activeMasterGame ? 'bg-red-500 animate-pulse' : isOutOfBook ? 'bg-cyan-400 animate-pulse' : 'bg-amber-400'}`}></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              {activeMasterGame
                ? "Meisterpartie-Wiedergabe"
                : isOutOfBook
                ? (stockfishStatus === 'ready' ? "Freie Stellung • Stockfish-Analyse" : "Freie Stellung • Offline-Engine")
                : "Eröffnungs-Enzyklopädie"}
            </span>
          </div>
          <div className="flex items-center space-x-1.5">
            {isOffline && (
              <span className="text-[10px] font-bold bg-cyan-950/80 text-cyan-300 border border-cyan-700/60 px-2 py-0.5 rounded-md flex items-center space-x-1">
                <span>Offline</span>
              </span>
            )}
            <span
              className="text-xs font-mono font-bold bg-stone-950 px-2.5 py-0.5 rounded-md text-cyan-300 border border-stone-700/80 flex items-center space-x-1"
              title={engineResult?.engineName || "Engine"}
            >
              <Cpu className="w-3 h-3 text-cyan-400" />
              <span>{engineEvalLabel}</span>
            </span>
            {moveHistory.length > 0 && (
              <span className="text-xs font-mono bg-stone-950 px-2 py-0.5 rounded-md text-amber-400 border border-stone-700/80">
                Zug {Math.ceil(moveHistory.length / 2)}
              </span>
            )}
          </div>
        </div>

        <h2 className="text-lg sm:text-xl font-bold text-white leading-tight">
          {activeMasterGame
            ? `${activeMasterGame.white} vs. ${activeMasterGame.black}`
            : data?.name || "Freies Spiel / Eigene Variante"}
        </h2>

        {!activeMasterGame && data?.reputation && (
          <div className="mt-2">
            <span className={`inline-flex items-center space-x-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${getReputationBadgeStyle(data.reputation)}`}>
              <Award className="w-3 h-3" />
              <span>{data.reputation}</span>
            </span>
          </div>
        )}

        {!activeMasterGame && !isOutOfBook && transpositionHint && (
          <div className="mt-1.5 inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-md bg-stone-900/90 border border-amber-700/35 text-[10px] text-amber-200/90 font-semibold">
            <GitBranch className="w-3 h-3 text-amber-400" />
            <span>{transpositionHint}</span>
          </div>
        )}

        {!activeMasterGame && isOutOfBook && principleAnalysis?.verdictBadge && (
          <div className="mt-2">
            <span className={`inline-flex items-center space-x-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${verdictToneClass}`}>
              <Activity className="w-3 h-3" />
              <span>{principleAnalysis.verdictBadge}</span>
            </span>
          </div>
        )}

        {activeMasterGame && (
          <p className="text-xs text-stone-400 mt-1">
            {activeMasterGame.event} ({activeMasterGame.year}) • {activeMasterGame.opening}
          </p>
        )}
      </div>

      {/* Mode Switch Tabs */}
      <div className="flex border-b border-stone-800/90 bg-stone-950/60 text-xs sm:text-sm font-semibold">
        {tabs.map(({ id, label, Icon, activeClass, showDot }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex-1 py-3 flex items-center justify-center space-x-1.5 transition-colors cursor-pointer ${
              activeTab === id ? activeClass : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
            {showDot && <span className="w-2 h-2 rounded-full bg-red-500 ml-1"></span>}
          </button>
        ))}
      </div>

      {/* Tab Body */}
      <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-5 max-h-[540px] lg:max-h-[600px]">
        {/* TAB 1: EXPLANATION & STRATEGY */}
        {activeTab === 'explanation' && (
          <div className="space-y-4">
            {activeMasterGame && (
              <div className="bg-red-950/40 border border-red-800/60 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-red-400 flex items-center space-x-1.5">
                    <Crosshair className="w-4 h-4" />
                    <span>Aktive Meisterpartie</span>
                  </span>
                  <button
                    onClick={onStopMasterGame}
                    className="text-xs text-stone-400 hover:text-white underline cursor-pointer"
                  >
                    Beenden
                  </button>
                </div>

                {!isMasterFinished ? (
                  <p className="text-sm text-stone-200">
                    Folge dem <span className="text-red-400 font-bold">roten Pfeil</span> auf dem Brett. Nächster historischer Zug:{' '}
                    <span className="font-mono font-bold bg-stone-950 px-2 py-0.5 rounded text-red-300 border border-red-800">
                      {activeMasterGame.moves[masterGameIndex]}
                    </span>
                  </p>
                ) : (
                  <div className="flex items-center space-x-2 text-emerald-400 font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Partie vollständig durchgespielt! Ergebnis: {activeMasterGame.result}</span>
                  </div>
                )}

                {masterMoveNotice && (
                  <div className="flex items-start space-x-2 bg-amber-950/60 border border-amber-700/60 text-amber-200 text-xs p-2.5 rounded-lg">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-400" />
                    <span>{masterMoveNotice}</span>
                  </div>
                )}

                {currentMasterComment && (
                  <div className="bg-stone-950/70 p-3 rounded-lg border border-stone-800 text-xs sm:text-sm text-stone-200 italic">
                    "{currentMasterComment}"
                  </div>
                )}

                <div className="flex items-center space-x-2 pt-1">
                  <button
                    onClick={onPrevMasterMove}
                    disabled={masterGameIndex <= 0}
                    className="flex-1 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-40 text-xs font-semibold flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Zurück</span>
                  </button>
                  <button
                    onClick={onNextMasterMove}
                    disabled={isMasterFinished}
                    className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    <span>Zug ausführen</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Encyclopedia Explanation */}
            {data ? (
              <>
                <div className="bg-stone-800/50 rounded-xl p-4 border border-stone-700/50 space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1.5">
                    <Info className="w-4 h-4" />
                    <span>Idee & Charakteristik</span>
                  </h3>
                  <p className="text-sm text-stone-200 leading-relaxed">{data.explanation}</p>
                </div>

                {/* Drawbacks & Risks (for sidelines / dubious openings) */}
                {data.drawbacks && data.drawbacks.length > 0 && (
                  <div className="bg-red-950/40 rounded-xl p-4 border border-red-800/60 space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-red-400 flex items-center space-x-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Nachteile, Schwächen & Widerlegung</span>
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-red-100">
                      {data.drawbacks.map((d, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <span className="text-red-400 font-bold mt-0.5">!</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {data.strategicGoals && data.strategicGoals.length > 0 && (
                  <div className="bg-stone-800/30 rounded-xl p-4 border border-stone-800 space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Strategische Ziele
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-stone-300">
                      {data.strategicGoals.map((goal, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-emerald-400 font-bold mt-0.5">•</span>
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Pawn Structure & Motifs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.pawnStructure && (
                    <div className="bg-stone-950/60 p-3 rounded-xl border border-stone-800">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-1">
                        Bauernstruktur
                      </div>
                      <p className="text-xs text-stone-300">{data.pawnStructure}</p>
                    </div>
                  )}
                  {data.tacticalMotifs && data.tacticalMotifs.length > 0 && (
                    <div className="bg-stone-950/60 p-3 rounded-xl border border-stone-800">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-1">
                        Taktische Motive
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {data.tacticalMotifs.map((m, i) => (
                          <span key={i} className="text-[11px] bg-stone-800 text-amber-300 px-2 py-0.5 rounded border border-stone-700">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* REAL-TIME OFFLINE ENGINE & PRINCIPLE ANALYSIS FOR ANY POSITION */
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-cyan-950/50 to-stone-900 border border-cyan-700/50 rounded-xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center space-x-1.5">
                      <Cpu className="w-4 h-4" />
                      <span>
                        {engineResult?.engineName || 'Offline-Engine'} (Tiefe {engineResult?.depth || 3})
                      </span>
                    </h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-200 border border-cyan-800">
                      {stockfishStatus === 'ready' ? 'Echter Stockfish (Lokal/Cache)' : 'Offline-Fallback aktiv'}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                    Du hast das feste Buchrepertoire verlassen. Deine Stellung wird jetzt in Echtzeit von der lokalen Engine (inkl. <span className="text-cyan-300 font-bold">türkisem Bestzug-Pfeil</span>) und dem Schachprinzipien-Analysator bewertet!
                  </p>

                  {engineResult?.bestMove && (
                    <button
                      onClick={() => onJumpToMove(engineResult.bestMove.san)}
                      className="w-full py-2.5 px-3 rounded-xl bg-cyan-900/50 hover:bg-cyan-800/60 border border-cyan-600/60 flex items-center justify-between transition-all cursor-pointer"
                    >
                      <span className="flex items-center space-x-2 text-xs font-bold text-cyan-200">
                        <Zap className="w-4 h-4 text-cyan-400" />
                        <span>Bester Zug laut {engineResult.engineName || 'Engine'}:</span>
                      </span>
                      <span className="font-mono font-extrabold text-sm bg-stone-950 text-cyan-300 px-2.5 py-0.5 rounded border border-cyan-700">
                        {engineResult.bestMove.san}
                      </span>
                    </button>
                  )}
                </div>

                {principleAnalysis && (
                  <>
                    <div className="bg-stone-800/40 rounded-xl p-4 border border-stone-700/60 space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1.5">
                        <Activity className="w-4 h-4" />
                        <span>Echtzeit-Bewertung & Prinzipien</span>
                      </h3>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-stone-200">
                        {principleAnalysis.strategicInsights.map((tip, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <span className="text-amber-400 font-bold mt-0.5">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {principleAnalysis.tacticalWarnings.length > 0 && (
                      <div className="bg-amber-950/30 rounded-xl p-4 border border-amber-800/50 space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center space-x-1.5">
                          <AlertTriangle className="w-4 h-4" />
                          <span>Konkrete Hinweise & Taktik</span>
                        </h3>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-amber-100">
                          {principleAnalysis.tacticalWarnings.map((w, i) => (
                            <li key={i} className="flex items-start space-x-2">
                              <span className="text-amber-400 font-bold mt-0.5">→</span>
                              <span>{w}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="bg-stone-950/60 p-3 rounded-xl border border-stone-800 text-xs text-stone-400">
                      {principleAnalysis.pawnStructureSummary}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Quick Sideline Hints */}
            {data?.sidelineNotes && Object.keys(data.sidelineNotes).length > 0 && (
              <div className="bg-stone-800/40 rounded-xl p-4 border border-stone-700/40 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400">
                  Wichtige nächste Züge & Nebenlinien
                </h3>
                <div className="space-y-2">
                  {Object.entries(data.sidelineNotes).map(([san, note]) => (
                    <button
                      key={san}
                      onClick={() => onJumpToMove(san)}
                      className="w-full text-left flex items-start space-x-2.5 p-2 rounded-lg hover:bg-stone-800 transition-colors group cursor-pointer"
                    >
                      <span className="font-mono font-bold text-xs bg-stone-950 text-emerald-400 border border-stone-700 px-2 py-0.5 rounded group-hover:border-emerald-500">
                        {san}
                      </span>
                      <span className="text-xs text-stone-300 leading-snug">{note}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: COLOR-CODED ARROW LEGEND & BRANCHES */}
        {activeTab === 'arrows' && (
          <div className="space-y-4">
            <div className="bg-stone-800/40 border border-stone-700/60 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-stone-300">
                <Palette className="w-4 h-4 text-amber-400" />
                <span>Farblegende der Brett-Pfeile</span>
              </div>
              <div className="grid grid-cols-1 gap-1.5 text-xs text-stone-300">
                {STATIC_ARROW_LEGEND.map((item) => (
                  <div key={item.label} className="flex items-center space-x-2">
                    <span className={`w-4 h-1.5 rounded-full ${item.dotClass} inline-block`}></span>
                    <span>
                      <strong className={item.labelClass}>{item.label}</strong> –{' '}
                      {item.isEngine
                        ? `Engine-Empfehlung (${engineResult?.engineName || 'Stockfish'} / Offline-Fallback)`
                        : item.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {availableMoves.length === 0 ? (
              <div className="text-center py-6 space-y-3">
                <p className="text-stone-400 text-xs sm:text-sm">
                  Für diese Stellung sind keine weiteren festen Theoriezweige hinterlegt.
                </p>
                {engineResult?.bestMove && (
                  <button
                    onClick={() => onJumpToMove(engineResult.bestMove.san)}
                    className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-cyan-950/70 hover:bg-cyan-900/70 border border-cyan-600/60 text-cyan-200 text-xs font-bold cursor-pointer"
                  >
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    <span>Engine-Vorschlag spielen: {engineResult.bestMove.san}</span>
                  </button>
                )}
              </div>
            ) : (
              availableMoves.map((san, idx) => {
                const arrowColor = THEORY_ARROW_COLORS[idx % THEORY_ARROW_COLORS.length];
                const childNode = currentNode.children[san];
                const note =
                  data?.sidelineNotes?.[san] ||
                  childNode?.encyclopediaData?.name ||
                  "Theoriezug – führt weiter in den Eröffnungsbaum.";
                const rep = childNode?.encyclopediaData?.reputation;

                return (
                  <button
                    key={san}
                    onClick={() => onJumpToMove(san)}
                    className="w-full text-left bg-stone-800/50 hover:bg-stone-800 border border-stone-700/60 rounded-xl p-3.5 transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-start space-x-3">
                      <span
                        className="w-3.5 h-3.5 rounded-full mt-1 flex-shrink-0 ring-2 ring-stone-950"
                        style={{ backgroundColor: arrowColor }}
                      ></span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-bold text-white text-sm group-hover:text-amber-300">
                            {san}
                          </span>
                          {idx === 0 && (
                            <span className="text-[10px] uppercase tracking-wider bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800">
                              Hauptzug
                            </span>
                          )}
                          {rep && REPUTATION_HIGHLIGHT_REGEX.test(rep) && (
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${getReputationBadgeStyle(rep)}`}>
                              {rep.split('/')[0].trim()}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-400 mt-0.5 leading-snug">{note}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-stone-500 group-hover:text-white flex-shrink-0 ml-2" />
                  </button>
                );
              })
            )}
          </div>
        )}

        {/* TAB 3: HISTORIC MASTER GAMES */}
        {activeTab === 'games' && (
          <div className="space-y-3">
            <p className="text-xs text-stone-400">
              Wähle eine berühmte Meisterpartie aus. Die App markiert jeden nächsten historischen Zug mit einem <span className="text-red-400 font-bold">roten Pfeil</span> direkt auf dem Schachbrett!
            </p>
            {MASTER_GAMES_DB.map((mg) => {
              const isSelected = activeMasterGame?.id === mg.id;
              return (
                <div
                  key={mg.id}
                  onClick={() => onSelectMasterGame(mg)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-red-950/30 border-red-500/70 shadow-lg shadow-red-950/40'
                      : 'bg-stone-800/40 border-stone-700/50 hover:bg-stone-800/80 hover:border-stone-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-white">
                      {mg.white} vs. {mg.black}
                    </span>
                    <span className="text-xs font-mono bg-stone-950 px-2 py-0.5 rounded text-stone-300 border border-stone-700">
                      {mg.result}
                    </span>
                  </div>
                  <div className="text-xs text-amber-400 font-medium">{mg.opening}</div>
                  <div className="flex items-center justify-between mt-2 text-[11px] text-stone-400">
                    <span>{mg.event} ({mg.year})</span>
                    <span className={isSelected ? "text-red-400 font-bold" : "text-stone-500"}>
                      {isSelected ? "● Aktiv" : `${Math.ceil(mg.moves.length / 2)} Züge →`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Optionaler Lichess Opening Explorer (nur online, einklappbar, verändert Layout nicht) */}
      {!isOffline && !activeMasterGame && (
        <div className="border-t border-stone-800 bg-stone-950/75 px-3 py-2">
          <button
            onClick={() => setExplorerOpen((o) => !o)}
            className="w-full flex items-center justify-between text-[11px] font-bold text-stone-300 hover:text-amber-300 cursor-pointer"
          >
            <span className="flex items-center space-x-1.5">
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              <span>Lichess Opening Explorer (Praxis-Quoten)</span>
            </span>
            {explorerOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {explorerOpen && (
            <div className="mt-2 space-y-2">
              <div className="flex items-center justify-between text-[10px]">
                <div className="flex space-x-1">
                  {[{ id: 'masters', label: 'Meister' }, { id: 'lichess', label: 'Club 1600–2200' }].map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setExplorerDb(d.id)}
                      className={`px-2 py-0.5 rounded font-bold cursor-pointer ${explorerDb === d.id ? 'bg-sky-500 text-stone-950' : 'bg-stone-800 text-stone-400 hover:text-stone-200'}`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
                {explorerData && <span className="text-stone-500 font-mono">{explorerData.totalGames.toLocaleString('de-DE')} Partien</span>}
              </div>

              {explorerLoading ? (
                <div className="text-[11px] text-stone-500 py-1">Lade Praxis-Statistiken…</div>
              ) : !explorerData || explorerData.moves.length === 0 ? (
                <div className="text-[11px] text-stone-500 py-1">Keine Datenbank-Partien für diese Stellung.</div>
              ) : (
                <div className="space-y-1">
                  {explorerData.moves.map((m) => (
                    <button
                      key={m.san}
                      onClick={() => onJumpToMove && onJumpToMove(m.san)}
                      className="w-full flex items-center space-x-2 px-2 py-1 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 text-[11px] cursor-pointer"
                    >
                      <span className="font-mono font-bold text-amber-300 w-10 text-left">{m.san}</span>
                      <span className="text-[10px] text-stone-400 w-12 text-right font-mono">{m.total >= 1000 ? `${(m.total / 1000).toFixed(1)}k` : m.total}</span>
                      <div className="flex-1 h-3 rounded overflow-hidden flex text-[9px] font-bold leading-3">
                        {m.whitePct > 0 && <div style={{ width: `${m.whitePct}%` }} className="bg-stone-200 text-stone-950 text-center overflow-hidden">{m.whitePct >= 18 ? `${m.whitePct}%` : ''}</div>}
                        {m.drawPct > 0 && <div style={{ width: `${m.drawPct}%` }} className="bg-stone-500 text-white text-center overflow-hidden">{m.drawPct >= 18 ? `${m.drawPct}%` : ''}</div>}
                        {m.blackPct > 0 && <div style={{ width: `${m.blackPct}%` }} className="bg-stone-900 text-stone-200 text-center border-l border-stone-700 overflow-hidden">{m.blackPct >= 18 ? `${m.blackPct}%` : ''}</div>}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Footer: Current FEN */}
      <div className="px-4 py-2 bg-stone-950 border-t border-stone-800 flex items-center justify-between text-[10px] font-mono text-stone-500">
        <span className="truncate max-w-[340px]" title={fen}>FEN: {fen}</span>
      </div>
    </div>
  );
});

SmartInfoPanel.displayName = 'SmartInfoPanel';

export default SmartInfoPanel;
