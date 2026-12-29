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
  Search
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
  onSparFromCurrentPosition
}) {
  const [bookSearch, setBookSearch] = useState('');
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
          <span
            className={`font-bold text-sm flex items-center gap-1.5 ${
              isMistake ? 'text-rose-300' : 'text-indigo-200'
            }`}
          >
            {isMistake && <AlertTriangle className="w-4 h-4 shrink-0" />}
            <span>{diagram.title}</span>
          </span>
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
          <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-200 text-xs font-bold">
            {readChapters.length}/{chapters.length} gelesen
          </span>
        </div>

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
      </div>

      {/* Kapitel-Inhalt: Größere Schrift, viel Luft, KEIN abgeschnittener Innen-Scrollbar! */}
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
    </div>
  );
});

BookPanel.displayName = 'BookPanel';
export default BookPanel;
