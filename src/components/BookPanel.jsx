import React, { memo } from 'react';
import { BookOpen, CheckCircle2, Play } from 'lucide-react';

const BookPanel = memo(function BookPanel({
  chapters,
  currentChapter,
  setSelectedChapterId,
  readChapters,
  onToggleRead,
  activeBookDiagram,
  bookMoveIdx,
  jumpToBookMove
}) {
  return (
    <div className="salon-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
        <h2 className="text-base font-bold text-indigo-300 flex items-center gap-2">
          <BookOpen className="w-5 h-5" />
          Interaktives Lehrbuch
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
            <h4 className="text-sm font-bold text-amber-300">{sec.heading}</h4>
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
                      onClick={() => jumpToBookMove(sec.diagram, mIdx + 1)}
                      className={`px-2 py-1 rounded font-mono text-xs ${
                        activeBookDiagram?.title === sec.diagram.title &&
                        bookMoveIdx === mIdx + 1
                          ? 'bg-indigo-500 text-white font-bold'
                          : 'bg-stone-900 text-indigo-200 border border-stone-700'
                      }`}
                    >
                      {mIdx % 2 === 0 ? `${Math.floor(mIdx / 2) + 1}. ` : ''}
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
            onClick={() => onToggleRead(currentChapter.id)}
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
  );
});

BookPanel.displayName = 'BookPanel';
export default BookPanel;
