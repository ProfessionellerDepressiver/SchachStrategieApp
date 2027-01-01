import React, { memo, useState, useMemo } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Play,
  Pause,
  AlertTriangle,
  Brain,
  Swords,
  Compass,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Search,
  Layers,
  StickyNote,
  Bookmark,
  Star,
  BookA,
  Gamepad2,
  Sparkles
} from 'lucide-react';

const BookPanel = memo(function BookPanel({
  chapters,
  currentChapter,
  setSelectedChapterId,
  readChapters,
  onToggleRead,
  activeBookDiagram,
  bookMoveIdx,
  jumpToBookMove,
  bookAutoPlay,
  onToggleBookAutoPlay,
  onOpenQuizCategory,
  onOpenSparringGroup,
  onOpenOpeningPack,
  onSparFromCurrentPosition,
  pawnStructures,
  repertoireGuide,
  bookNotes,
  onSaveBookNote,
  bookBookmarks,
  onToggleBookBookmark,
  glossaryTerms,
  recommendedChapterIds,
  bookPlayAlongMode,
  setBookPlayAlongMode
}) {
  const [bookSubTab, setBookSubTab] = useState('chapters');
  const [repFilter, setRepFilter] = useState('all');
  const [glossarySearch, setGlossarySearch] = useState('');
  const [miniCheckAnswers, setMiniCheckAnswers] = useState({});
  const favoritePackIds = useMemo(() => {
    try {
      const raw = localStorage.getItem('uom_drill_favorites_v1');
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch { return []; }
  }, [bookSubTab]);

  const filteredRepertoireGuide = useMemo(() => {
    const list = repertoireGuide || [];
    const favSet = new Set(favoritePackIds);
    const filtered = list.filter((item) => {
      if (repFilter === 'favorites') return favSet.has(item.packId);
      if (repFilter === 'white') return item.side === 'white';
      if (repFilter === 'black') return item.side === 'black';
      return true;
    });
    return filtered.sort((a, b) => (favSet.has(b.packId) ? 1 : 0) - (favSet.has(a.packId) ? 1 : 0));
  }, [repertoireGuide, repFilter, favoritePackIds]);
  const [selectedStructId, setSelectedStructId] = useState(pawnStructures?.[0]?.id || 'ps-carlsbad');
  const [bookSearch, setBookSearch] = useState('');
  const [noteOpen, setNoteOpen] = useState(false);
  const currentStructure = pawnStructures?.find((s) => s.id === selectedStructId) || pawnStructures?.[0];
  const searchResults = useMemo(() => {
    const q = bookSearch.trim().toLowerCase();
    if (!q) return [];
    return chapters.filter((ch) => {
      const hay = [
        ch.title,
        ch.area,
        ch.intro,
        ...(ch.sections || []).map((s) => `${s.heading} ${s.body} ${s.keyTakeaway || ''}`),
        ...(ch.checklist || [])
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [chapters, bookSearch]);

  const currentIdx = chapters.findIndex((c) => c.id === currentChapter.id);
  const prevChapter = currentIdx > 0 ? chapters[currentIdx - 1] : null;
  const nextChapter =
    currentIdx >= 0 && currentIdx < chapters.length - 1
      ? chapters[currentIdx + 1]
      : null;

  const renderDiagramBox = (diagram, isMistake = false) => {
    if (!diagram) return null;
    const isActive = activeBookDiagram?.title === diagram.title;
    const totalMoves = diagram.moves?.length || 0;

    return (
      <div
        className={`p-3.5 sm:p-4 rounded-xl border space-y-3 ${
          isMistake
            ? 'bg-rose-950/30 border-rose-500/45'
            : isActive
            ? 'bg-indigo-950/45 border-indigo-400/70 shadow-md'
            : 'bg-indigo-950/25 border-indigo-500/35'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className={`font-bold text-sm flex items-center gap-1.5 ${isMistake ? 'text-rose-300' : 'text-indigo-200'}`}>
              {isMistake && <AlertTriangle className="w-4 h-4 shrink-0" />}
              <span>{diagram.title}</span>
            </span>
            {onToggleBookBookmark && (
              <button
                onClick={() => onToggleBookBookmark({ title: diagram.title, fen: diagram.fen, moves: diagram.moves, moveNotes: diagram.moveNotes || null, caption: diagram.caption || '' })}
                className={`p-1 rounded-md border cursor-pointer shrink-0 ${(bookBookmarks || []).some((bm) => bm.title === diagram.title) ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-stone-900 border-stone-700 text-stone-500 hover:text-amber-300'}`}
                title="Diagramm als Lesezeichen speichern"
              >
                <Bookmark className={`w-3.5 h-3.5 ${(bookBookmarks || []).some((bm) => bm.title === diagram.title) ? 'fill-amber-400' : ''}`} />
              </button>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {!isActive ? (
              <button
                onClick={() => jumpToBookMove(diagram, 0)}
                className={`px-3 py-1.5 rounded-lg text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                  isMistake
                    ? 'bg-rose-600 hover:bg-rose-500'
                    : 'bg-indigo-600 hover:bg-indigo-500'
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                Auf Brett laden
              </button>
            ) : (
              <span className="px-2 py-0.5 rounded-md bg-indigo-500/25 border border-indigo-400/50 text-indigo-200 text-[11px] font-bold">
                Aktiv • Zug {bookMoveIdx}/{totalMoves}
              </span>
            )}
            {!isMistake && isActive && onSparFromCurrentPosition && (
              <button
                onClick={() => onSparFromCurrentPosition(diagram.title)}
                className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                title="Diese Stellung direkt im Sparring gegen Stockfish spielen"
              >
                <Swords className="w-3.5 h-3.5" />
                Sparren
              </button>
            )}
          </div>
        </div>

        {/* Eingebaute Nachspiel-Steuerung direkt am aktiven Diagramm */}
        {isActive && totalMoves > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-lg bg-stone-950/80 border border-stone-800">
            <button
              onClick={() => jumpToBookMove(diagram, 0)}
              disabled={bookMoveIdx <= 0}
              className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-35 text-stone-200 cursor-pointer"
              title="Anfang"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => jumpToBookMove(diagram, bookMoveIdx - 1)}
              disabled={bookMoveIdx <= 0}
              className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-35 text-stone-200 cursor-pointer"
              title="Zug zurück"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {onToggleBookAutoPlay && (
              <button
                onClick={onToggleBookAutoPlay}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                  bookAutoPlay
                    ? 'bg-amber-500 text-stone-950'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                }`}
              >
                {bookAutoPlay ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Abspielen
                  </>
                )}
              </button>
            )}
            <button
              onClick={() => jumpToBookMove(diagram, bookMoveIdx + 1)}
              disabled={bookMoveIdx >= totalMoves}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-35 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
              title="Nächster Zug"
            >
              <span>Weiter</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => jumpToBookMove(diagram, totalMoves)}
              disabled={bookMoveIdx >= totalMoves}
              className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-35 text-stone-200 cursor-pointer"
              title="Ende"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Anklickbare Zugfolge (größer & gut tippbar) */}
        <div className="flex flex-wrap gap-1.5">
          {diagram.moves.map((mv, mIdx) => (
            <button
              key={mIdx}
              onClick={() => jumpToBookMove(diagram, mIdx + 1)}
              className={`px-2.5 py-1.5 rounded-lg font-mono text-xs sm:text-sm cursor-pointer transition ${
                isActive && bookMoveIdx === mIdx + 1
                  ? isMistake
                    ? 'bg-rose-500 text-white font-bold shadow'
                    : 'bg-indigo-500 text-white font-bold shadow'
                  : isMistake
                  ? 'bg-stone-900 hover:bg-rose-950/60 text-rose-200 border border-rose-900/60'
                  : 'bg-stone-900 hover:bg-indigo-950/60 text-indigo-100 border border-stone-700'
              }`}
            >
              {mIdx % 2 === 0 ? `${Math.floor(mIdx / 2) + 1}. ` : ''}
              {mv}
            </button>
          ))}
        </div>

        {isActive && bookMoveIdx > 0 && diagram.moveNotes?.[bookMoveIdx - 1] && (
          <div className="p-2.5 rounded-lg bg-amber-500/15 border border-amber-400/45 text-amber-100 text-xs sm:text-sm font-semibold leading-snug">
            💡 Zug {Math.ceil(bookMoveIdx / 2)} ({diagram.moves[bookMoveIdx - 1]}):{' '}
            {diagram.moveNotes[bookMoveIdx - 1]}
          </div>
        )}

        {diagram.caption && (
          <p className="text-xs sm:text-sm text-stone-200/90 leading-relaxed">
            {diagram.caption}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="salon-card rounded-2xl p-4 sm:p-5 space-y-4">
      {/* Kompakte Kapitel-Leiste direkt oben */}
      <div className="space-y-2.5 border-b border-stone-800 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-extrabold text-indigo-200 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            Interaktives Lehrbuch
          </h2>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setBookSubTab('chapters')} className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${bookSubTab === 'chapters' ? 'bg-indigo-600 text-white' : 'bg-stone-800 text-stone-300'}`}>
              📖 Kapitel ({chapters.length})
            </button>
            {pawnStructures?.length > 0 && (
              <button
                onClick={() => {
                  setBookSubTab('structures');
                  if (currentStructure) jumpToBookMove({ title: currentStructure.name, fen: currentStructure.fen, moves: currentStructure.moves, caption: currentStructure.source }, 0);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer ${bookSubTab === 'structures' ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-300'}`}
              >
                <Layers className="w-3.5 h-3.5" /> Strukturen ({pawnStructures.length})
              </button>
            )}
            {repertoireGuide?.length > 0 && (
              <button onClick={() => setBookSubTab('repertoire')} className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer ${bookSubTab === 'repertoire' ? 'bg-sky-500 text-stone-950' : 'bg-stone-800 text-stone-300'}`}>
                <Star className="w-3.5 h-3.5" /> Repertoire
              </button>
            )}
            {glossaryTerms?.length > 0 && (
              <button onClick={() => setBookSubTab('glossary')} className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer ${bookSubTab === 'glossary' ? 'bg-emerald-500 text-stone-950' : 'bg-stone-800 text-stone-300'}`}>
                <BookA className="w-3.5 h-3.5" /> Glossar ({glossaryTerms.length})
              </button>
            )}
          </div>
        </div>

        {bookSubTab === 'chapters' && (
        <>
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={bookSearch}
            onChange={(e) => setBookSearch(e.target.value)}
            placeholder="Begriff suchen (z. B. Lucena, Isolani, Prophylaxe, Karlsbad)..."
            className="w-full rounded-xl bg-stone-950 border border-stone-800 pl-8 pr-3 py-1.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-indigo-400"
          />
        </div>

        {bookSearch.trim() && (
          <div className="flex flex-wrap gap-1.5">
            {searchResults.length === 0 ? (
              <span className="text-xs text-stone-400">Kein Kapitel gefunden.</span>
            ) : (
              searchResults.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => {
                    setSelectedChapterId(ch.id);
                    setBookSearch('');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-indigo-950/70 hover:bg-indigo-800/70 border border-indigo-500/50 text-indigo-200 text-xs font-bold cursor-pointer"
                >
                  Kap. {ch.number}: {ch.title}
                </button>
              ))
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          {setBookPlayAlongMode && (
            <button onClick={() => setBookPlayAlongMode((v) => !v)} className={`px-2.5 py-1 rounded-lg text-xs font-bold border flex items-center gap-1.5 cursor-pointer transition ${bookPlayAlongMode ? 'bg-emerald-600 border-emerald-400 text-white shadow' : 'bg-stone-900 border-stone-700 text-stone-300 hover:border-emerald-500/50'}`} title="Stoppt jedes Diagramm vor dem Musterzug – ziehe ihn erst selbst auf dem Brett!">
              <Gamepad2 className="w-3.5 h-3.5" /> {bookPlayAlongMode ? 'Mitspielen-Modus: AN (Ziehe selbst!)' : 'Mitspielen-Modus: AUS'}
            </button>
          )}
          {recommendedChapterIds?.length > 0 && (
            <div className="flex flex-wrap items-center gap-1 text-[11px]">
              <span className="text-amber-300 font-bold flex items-center gap-1"><Sparkles className="w-3 h-3" /> Empfohlen:</span>
              {recommendedChapterIds.map((cid) => {
                const ch = chapters.find((c) => c.id === cid);
                if (!ch) return null;
                return <button key={cid} onClick={() => setSelectedChapterId(cid)} className="px-2 py-0.5 rounded-md bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/45 text-amber-200 font-bold cursor-pointer">Kap. {ch.number}</button>;
              })}
            </div>
          )}
        </div>

        {(bookBookmarks || []).length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-[11px]">
            <span className="text-amber-300 font-bold shrink-0 flex items-center gap-1">
              <Bookmark className="w-3 h-3 fill-amber-400" /> Lesezeichen:
            </span>
            {bookBookmarks.map((bm) => (
              <button key={bm.title} onClick={() => jumpToBookMove(bm, 0)} className="shrink-0 px-2 py-0.5 rounded-lg bg-amber-950/50 hover:bg-amber-900/60 border border-amber-500/40 text-amber-200 font-semibold cursor-pointer">
                {bm.title.replace(/^Muster-Diagramm:\s*/i, '').slice(0, 30)}
              </button>
            ))}
          </div>
        )}

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {chapters.map((ch) => (
            <button
              key={ch.id}
              onClick={() => setSelectedChapterId(ch.id)}
              className={`shrink-0 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border flex items-center gap-1.5 cursor-pointer transition ${
                ch.id === currentChapter.id
                  ? 'bg-indigo-600 border-indigo-400 text-white font-bold shadow'
                  : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-600'
              }`}
            >
              <span>
                {ch.id === 'ch-9-opening-bridge' ? 'Brücke' : `Kap. ${ch.number}`}
              </span>
              {readChapters.includes(ch.id) && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              )}
            </button>
          ))}
        </div>
        </>
        )}
      </div>

      {bookSubTab === 'glossary' && glossaryTerms?.length > 0 ? (
        <div className="space-y-3 text-xs sm:text-sm text-stone-100">
          <div className="p-3.5 rounded-xl bg-stone-950 border border-emerald-500/40 space-y-2">
            <div className="font-extrabold text-emerald-300 flex items-center gap-1.5"><BookA className="w-4 h-4" /> Schach-Strategie-Glossar ({glossaryTerms.length} Schlüsselbegriffe)</div>
            <input type="text" value={glossarySearch} onChange={(e) => setGlossarySearch(e.target.value)} placeholder="Begriff suchen (z. B. Zugzwang, Isolani, Triangulation, Prophylaxe...)" className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-emerald-400" />
          </div>
          <div className="grid grid-cols-1 gap-2">
            {glossaryTerms.filter((g) => { const q = glossarySearch.trim().toLowerCase(); return !q || `${g.term} ${g.definition}`.toLowerCase().includes(q); }).map((g) => {
              const ch = chapters.find((c) => c.id === g.chapterId);
              return (
                <div key={g.term} className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-amber-300 text-sm">{g.term}</span>
                    {ch && <button onClick={() => { setSelectedChapterId(ch.id); setBookSubTab('chapters'); }} className="px-2 py-0.5 rounded-md bg-indigo-950/70 hover:bg-indigo-800 border border-indigo-500/40 text-indigo-200 text-[11px] font-bold cursor-pointer shrink-0">Kap. {ch.number} lesen →</button>}
                  </div>
                  <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">{g.definition}</p>
                </div>
              );
            })}
          </div>
        </div>
      ) : bookSubTab === 'repertoire' && repertoireGuide?.length > 0 ? (
        <div className="space-y-4 text-xs sm:text-sm text-stone-100">
          <div className="p-4 rounded-xl bg-stone-950 border border-sky-500/40 space-y-2.5">
            <div className="font-extrabold text-sky-300 flex items-center gap-1.5">
              <Compass className="w-4 h-4" /> Dein Eröffnungsrepertoire → Mittelspiel- &amp; Buch-Guide
            </div>
            <p className="text-xs text-stone-300 leading-relaxed">
              Jede Eröffnung aus deinem Eröffnungs-Reiter führt in bestimmte <strong>Bauernstrukturen</strong> und <strong>Buchkapitel</strong>. Pinne im Reiter <em>Eröffnungen</em> deine Hauptwaffen mit ★ an, um sie hier direkt ganz oben zu sehen!
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: `Alle (${repertoireGuide.length})` },
                { id: 'favorites', label: `★ Meine Favoriten (${favoritePackIds.length})` },
                { id: 'white', label: '⬜ Weiß' },
                { id: 'black', label: '⬛ Schwarz' }
              ].map((f) => (
                <button key={f.id} onClick={() => setRepFilter(f.id)} className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${repFilter === f.id ? 'bg-sky-500 border-sky-400 text-stone-950' : 'bg-stone-900 border-stone-700 text-stone-300 hover:border-stone-500'}`}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          {filteredRepertoireGuide.length === 0 ? (
            <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 text-stone-400 text-xs">
              Noch keine Favoriten angepinnt – tippe im Reiter <strong>Eröffnungen → Abfrage</strong> bei deinen Lieblings-Eröffnungen auf den Stern (★)!
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredRepertoireGuide.map((item) => {
                const isFav = favoritePackIds.includes(item.packId);
                const structObj = (pawnStructures || []).find((s) => s.id === item.structureId);
                return (
                  <div key={item.packId} className={`p-4 rounded-xl bg-stone-950 border space-y-2.5 ${isFav ? 'border-amber-500/60' : 'border-stone-800'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {isFav && <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />}
                        <span className="font-extrabold text-white text-sm">{item.name}</span>
                        <span className="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-700 font-mono text-[10px] text-amber-300">{item.eco}</span>
                      </div>
                      <span className="text-[11px] font-bold text-stone-400">{item.side === 'white' ? '⬜ Weiß' : '⬛ Schwarz'}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">{item.bridgePlan}</p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {structObj && (
                        <button
                          onClick={() => {
                            setSelectedStructId(structObj.id);
                            setBookSubTab('structures');
                            jumpToBookMove({ title: structObj.name, fen: structObj.fen, moves: structObj.moves, caption: structObj.source }, 0);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-200 text-xs font-bold cursor-pointer"
                        >
                          Struktur: {structObj.name} →
                        </button>
                      )}
                      {(item.chapterIds || []).map((cid) => {
                        const ch = chapters.find((c) => c.id === cid);
                        if (!ch) return null;
                        return (
                          <button key={cid} onClick={() => { setSelectedChapterId(cid); setBookSubTab('chapters'); }} className="px-2.5 py-1 rounded-lg bg-indigo-950/70 hover:bg-indigo-800/70 border border-indigo-500/40 text-indigo-200 text-xs font-bold cursor-pointer">
                            Kap. {ch.number}
                          </button>
                        );
                      })}
                      {onOpenOpeningPack && (
                        <button onClick={() => onOpenOpeningPack(item.packId)} className="px-2.5 py-1 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-200 text-xs font-bold cursor-pointer">
                          Abfragen →
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : bookSubTab === 'structures' && currentStructure ? (
        <div className="space-y-4 text-sm sm:text-[15px] leading-[1.65] text-stone-100">
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {pawnStructures.map((st) => (
              <button
                key={st.id}
                onClick={() => {
                  setSelectedStructId(st.id);
                  jumpToBookMove({ title: st.name, fen: st.fen, moves: st.moves, caption: st.source }, 0);
                }}
                className={`shrink-0 px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${st.id === currentStructure.id ? 'bg-amber-500 border-amber-300 text-stone-950 shadow' : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-600'}`}
              >
                {st.name}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-3">
            <div>
              <div className="text-xs text-amber-400 font-bold uppercase tracking-wider">Bauernstruktur-Atlas (Flores Rios)</div>
              <h3 className="text-lg font-extrabold text-white mt-0.5">{currentStructure.name}</h3>
              <p className="text-xs text-stone-400 mt-0.5">{currentStructure.source}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
              <div className="p-3 rounded-xl bg-stone-900 border border-stone-700 space-y-1">
                <div className="font-extrabold text-stone-100">⬜ Plan für Weiß</div>
                <p className="text-stone-300">{currentStructure.whitePlan}</p>
              </div>
              <div className="p-3 rounded-xl bg-stone-900 border border-stone-700 space-y-1">
                <div className="font-extrabold text-stone-100">⬛ Plan für Schwarz</div>
                <p className="text-stone-300">{currentStructure.blackPlan}</p>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-amber-950/35 border border-amber-700/40 text-xs sm:text-sm text-amber-100">
              <strong className="text-amber-300">Schlüssel-Hebel:</strong> {currentStructure.keyBreaks}
            </div>
            <div className="p-3 rounded-xl bg-indigo-950/35 border border-indigo-500/35 text-xs sm:text-sm text-indigo-100">
              <strong className="text-indigo-300">Endspiel-Charakter:</strong> {currentStructure.endgameNote}
            </div>
            {renderDiagramBox({ title: currentStructure.name, fen: currentStructure.fen, moves: currentStructure.moves, caption: 'Klicke die Muster-Fortsetzung durch oder teste die Struktur direkt gegen Stockfish!' }, false)}
            <div className="flex flex-wrap gap-2 pt-1">
              {currentStructure.openingPackId && onOpenOpeningPack && (
                <button onClick={() => onOpenOpeningPack(currentStructure.openingPackId)} className="px-3 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer">
                  <Compass className="w-3.5 h-3.5" /> Passende Eröffnung üben →
                </button>
              )}
              {currentStructure.quizCategory && onOpenQuizCategory && (
                <button onClick={() => onOpenQuizCategory(currentStructure.quizCategory)} className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs flex items-center gap-1.5 cursor-pointer">
                  <Brain className="w-3.5 h-3.5" /> Passendes Plan-Quiz →
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
      <div className="space-y-4 text-sm sm:text-[15px] leading-[1.7] text-stone-100/95">
        <div className="p-4 sm:p-5 rounded-xl bg-stone-950/90 border border-stone-800 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-indigo-300 font-semibold">
            <span>
              Kapitel {currentChapter.number} • {currentChapter.area}
            </span>
            <span className="text-stone-400">
              {currentChapter.authors} • {currentChapter.readingTime}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-amber-50 leading-snug">
            {currentChapter.title}
          </h3>
          <p className="text-stone-200">{currentChapter.intro}</p>
        </div>

        {currentChapter.sections.map((sec, idx) => (
          <div
            key={idx}
            className="p-4 sm:p-5 rounded-xl bg-stone-950/80 border border-stone-800 space-y-3"
          >
            <h4 className="text-base font-extrabold text-amber-300 leading-snug">
              {sec.heading}
            </h4>
            <p className="text-stone-100/95">{sec.body}</p>
            {sec.keyTakeaway && (
              <div className="p-3.5 rounded-xl bg-emerald-950/45 border border-emerald-500/40 text-emerald-100 text-sm leading-relaxed">
                <strong className="text-emerald-300">Merksatz:</strong>{' '}
                {sec.keyTakeaway}
              </div>
            )}
            {sec.diagram && renderDiagramBox(sec.diagram, false)}
          </div>
        ))}

        {/* Gegenbeispiel: Typischer 1500er-Fehler direkt auf dem Brett */}
        {currentChapter.mistakeDiagram &&
          renderDiagramBox(currentChapter.mistakeDiagram, true)}

        {/* Kapitel-Checkliste */}
        {currentChapter.miniCheck && (
          <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/45 to-stone-950 border border-indigo-500/45 space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-300">
              Verständnis-Check (Kapitel {currentChapter.number})
            </div>
            <p className="text-sm font-bold text-white leading-snug">{currentChapter.miniCheck.question}</p>
            <div className="space-y-1.5">
              {currentChapter.miniCheck.options.map((opt) => {
                const ans = miniCheckAnswers[currentChapter.id];
                const picked = ans === opt.id;
                let cls = 'bg-stone-900 border-stone-700 hover:border-indigo-400 text-stone-100';
                if (ans) {
                  cls = opt.correct ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200' : picked ? 'bg-rose-950/60 border-rose-500 text-rose-200' : 'bg-stone-900/50 border-stone-800 text-stone-500';
                }
                return (
                  <button
                    key={opt.id}
                    disabled={Boolean(ans)}
                    onClick={() => setMiniCheckAnswers((prev) => ({ ...prev, [currentChapter.id]: opt.id }))}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer disabled:cursor-default transition ${cls}`}
                  >
                    <strong className="uppercase mr-1.5">{`${opt.id})`}</strong>
                    {opt.text}
                  </button>
                );
              })}
            </div>
            {miniCheckAnswers[currentChapter.id] && (
              <div className="p-2.5 rounded-lg bg-stone-900/90 border border-stone-700 text-xs sm:text-sm text-emerald-200">
                {currentChapter.miniCheck.explanation}
              </div>
            )}
          </div>
        )}

        {currentChapter.checklist?.length > 0 && (
          <div className="p-4 rounded-xl bg-stone-950/90 border border-stone-800 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Checkliste für deine nächste Partie
            </div>
            <ul className="space-y-1.5 text-sm text-stone-200">
              {currentChapter.checklist.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Direkt trainieren: Verknüpfung zu Quiz, Sparring & Eröffnungen */}
        {currentChapter.practiceLinks && (
          <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/35 to-stone-950 border border-amber-700/40 space-y-3">
            <div className="font-bold text-amber-300 text-sm">
              Jetzt dieses Kapitel direkt aktiv trainieren:
            </div>
            <div className="flex flex-wrap gap-2">
              {currentChapter.practiceLinks.quizCategory && onOpenQuizCategory && (
                <button
                  onClick={() =>
                    onOpenQuizCategory(currentChapter.practiceLinks.quizCategory)
                  }
                  className="px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer transition"
                >
                  <Brain className="w-4 h-4" />
                  Plan-Quiz ({currentChapter.practiceLinks.quizCategory}) →
                </button>
              )}
              {currentChapter.practiceLinks.sparringGroup && onOpenSparringGroup && (
                <button
                  onClick={() =>
                    onOpenSparringGroup(currentChapter.practiceLinks.sparringGroup)
                  }
                  className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer transition"
                >
                  <Swords className="w-4 h-4" />
                  Sparring ({currentChapter.practiceLinks.sparringGroup}) →
                </button>
              )}
              {currentChapter.practiceLinks.openingPackId && onOpenOpeningPack && (
                <button
                  onClick={() =>
                    onOpenOpeningPack(currentChapter.practiceLinks.openingPackId)
                  }
                  className="px-3.5 py-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-200 font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer transition"
                >
                  <Compass className="w-4 h-4 text-sky-400" />
                  {currentChapter.practiceLinks.openingPackLabel || 'Eröffnung üben'} →
                </button>
              )}
            </div>
          </div>
        )}

        {onSaveBookNote && (
          <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
            <button onClick={() => setNoteOpen((o) => !o)} className="w-full flex items-center justify-between text-xs font-bold text-amber-300 cursor-pointer">
              <span className="flex items-center gap-1.5">
                <StickyNote className="w-3.5 h-3.5" /> Eigene Notizen zu Kapitel {currentChapter.number}{bookNotes?.[currentChapter.id] ? ' (gespeichert)' : ''}
              </span>
              <span className="text-stone-400">{noteOpen ? 'Ausblenden' : 'Öffnen'}</span>
            </button>
            {noteOpen && (
              <textarea rows={3} value={bookNotes?.[currentChapter.id] || ''} onChange={(e) => onSaveBookNote(currentChapter.id, e.target.value)} placeholder="Eigene Erkenntnisse aus deinen Partien zu diesem Kapitel notieren..." className="w-full rounded-lg bg-stone-900 border border-stone-700 p-2.5 text-xs sm:text-sm text-stone-100 focus:outline-none focus:border-amber-400" />
            )}
          </div>
        )}

        {/* Kapitel-Footer: Vorheriges / Gelesen / Nächstes */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-800">
          <button
            onClick={() => prevChapter && setSelectedChapterId(prevChapter.id)}
            disabled={!prevChapter}
            className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 disabled:opacity-35 text-stone-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Vorheriges</span>
          </button>

          <button
            onClick={() => onToggleRead(currentChapter.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              readChapters.includes(currentChapter.id)
                ? 'bg-emerald-600 text-white'
                : 'bg-stone-800 hover:bg-stone-700 text-stone-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {readChapters.includes(currentChapter.id)
              ? 'Abgeschlossen'
              : 'Als gelesen markieren'}
          </button>

          <button
            onClick={() => nextChapter && setSelectedChapterId(nextChapter.id)}
            disabled={!nextChapter}
            className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-35 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <span>Nächstes</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      )}
    </div>
  );
});

BookPanel.displayName = 'BookPanel';
export default BookPanel;
