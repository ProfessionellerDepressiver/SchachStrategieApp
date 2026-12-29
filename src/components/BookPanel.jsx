import React, { memo } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Play,
  AlertTriangle,
  Brain,
  Swords,
  Compass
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
  onOpenQuizCategory,
  onOpenSparringGroup,
  onOpenOpeningPack,
  onSparFromCurrentPosition
}) {
  const renderDiagramBox = (diagram, isMistake = false) => {
    if (!diagram) return null;
    const isActive = activeBookDiagram?.title === diagram.title;
    return (
      <div
        className={`p-3 rounded-xl border space-y-2 ${
          isMistake
            ? 'bg-rose-950/30 border-rose-500/40'
            : 'bg-indigo-950/30 border-indigo-500/40'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`font-bold flex items-center gap-1.5 ${
              isMistake ? 'text-rose-300' : 'text-indigo-300'
            }`}
          >
            {isMistake && <AlertTriangle className="w-3.5 h-3.5 shrink-0" />}
            {diagram.title}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => jumpToBookMove(diagram, 0)}
              className={`px-2 py-1 rounded text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
                isMistake
                  ? 'bg-rose-600 hover:bg-rose-500'
                  : 'bg-indigo-600 hover:bg-indigo-500'
              }`}
            >
              <Play className="w-3 h-3" />
              Laden
            </button>
            {!isMistake && isActive && onSparFromCurrentPosition && (
              <button
                onClick={() => onSparFromCurrentPosition(diagram.title)}
                className="px-2 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                title="Diese Stellung direkt im Sparring gegen Stockfish spielen"
              >
                <Swords className="w-3 h-3" />
                Sparren
              </button>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {diagram.moves.map((mv, mIdx) => (
            <button
              key={mIdx}
              onClick={() => jumpToBookMove(diagram, mIdx + 1)}
              className={`px-2 py-1 rounded font-mono text-xs cursor-pointer ${
                isActive && bookMoveIdx === mIdx + 1
                  ? isMistake
                    ? 'bg-rose-500 text-white font-bold'
                    : 'bg-indigo-500 text-white font-bold'
                  : isMistake
                  ? 'bg-stone-900 text-rose-200 border border-rose-900/60'
                  : 'bg-stone-900 text-indigo-200 border border-stone-700'
              }`}
            >
              {mIdx % 2 === 0 ? `${Math.floor(mIdx / 2) + 1}. ` : ''}
              {mv}
            </button>
          ))}
        </div>
        {diagram.caption && (
          <p className="text-[11px] text-stone-300/90 leading-snug">
            {diagram.caption}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="salon-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
        <h2 className="text-base font-bold text-indigo-300 flex items-center gap-2">
          <BookOpen className="w-5 h-5" />
          Interaktives Lehrbuch &amp; Trainings-Hub
        </h2>
        <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-300 text-xs font-bold">
          {readChapters.length}/{chapters.length} gelesen
        </span>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {chapters.map((ch) => (
          <button
            key={ch.id}
            onClick={() => setSelectedChapterId(ch.id)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 cursor-pointer ${
              ch.id === currentChapter.id
                ? 'bg-indigo-600 border-indigo-400 text-white font-bold'
                : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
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

      <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1 text-xs leading-relaxed">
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
            <h4 className="text-sm font-bold text-amber-300">{sec.heading}</h4>
            <p className="text-stone-200">{sec.body}</p>
            {sec.keyTakeaway && (
              <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200">
                <strong>Merksatz:</strong> {sec.keyTakeaway}
              </div>
            )}
            {sec.diagram && renderDiagramBox(sec.diagram, false)}
          </div>
        ))}

        {/* Gegenbeispiel: Typischer 1500er-Fehler direkt auf dem Brett */}
        {currentChapter.mistakeDiagram &&
          renderDiagramBox(currentChapter.mistakeDiagram, true)}

        {/* Direkt trainieren: Verknüpfung zu Quiz, Sparring & Eröffnungen */}
        {currentChapter.practiceLinks && (
          <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/35 to-stone-950 border border-amber-700/40 space-y-2.5">
            <div className="font-bold text-amber-300 text-xs">
              Jetzt dieses Kapitel direkt aktiv trainieren:
            </div>
            <div className="flex flex-wrap gap-2">
              {currentChapter.practiceLinks.quizCategory && onOpenQuizCategory && (
                <button
                  onClick={() =>
                    onOpenQuizCategory(currentChapter.practiceLinks.quizCategory)
                  }
                  className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs flex items-center gap-1.5 cursor-pointer transition"
                >
                  <Brain className="w-3.5 h-3.5" />
                  Plan-Quiz ({currentChapter.practiceLinks.quizCategory}) →
                </button>
              )}
              {currentChapter.practiceLinks.sparringGroup && onOpenSparringGroup && (
                <button
                  onClick={() =>
                    onOpenSparringGroup(currentChapter.practiceLinks.sparringGroup)
                  }
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
                >
                  <Swords className="w-3.5 h-3.5" />
                  Sparring ({currentChapter.practiceLinks.sparringGroup}) →
                </button>
              )}
              {currentChapter.practiceLinks.openingPackId && onOpenOpeningPack && (
                <button
                  onClick={() =>
                    onOpenOpeningPack(currentChapter.practiceLinks.openingPackId)
                  }
                  className="px-3 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
                >
                  <Compass className="w-3.5 h-3.5 text-sky-400" />
                  {currentChapter.practiceLinks.openingPackLabel || 'Eröffnung üben'} →
                </button>
              )}
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={() => onToggleRead(currentChapter.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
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
  );
});

BookPanel.displayName = 'BookPanel';
export default BookPanel;
