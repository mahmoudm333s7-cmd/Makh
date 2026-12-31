import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, BookOpen, CalendarDays } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { getNotes } from '../utils/notesLoader';

const NotesSection = ({ lang }) => {
  const notes = getNotes(lang);
  // Hide the entire section until at least one author-written note exists.
  if (notes.length === 0) return null;

  const ar = lang === 'ar';
  const basePath = ar ? '/ar/notes/' : '/notes/';
  const ArrowIcon = ar ? ArrowLeft : ArrowRight;
  const previewNotes = notes.slice(0, 3);

  return (
    <section id="notes" className="scroll-mt-28 max-w-6xl mx-auto px-4 w-full">
      <SectionHeader
        title={ar ? 'ملاحظات' : 'Notes'}
        subtitle={ar ? 'ملاحظات قصيرة مكتوبة في ملفات Markdown.' : 'Short technical notes published from Markdown.'}
        accent="sky"
        sectionId="notes"
        lang={lang}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {previewNotes.map((note) => (
          <Link
            key={note.slug}
            to={`${basePath}${note.slug}/`}
            className="glass-panel p-5 sm:p-6 border-sky-theme hover:border-sky-theme-strong transition-colors flex flex-col group"
          >
            <div className="flex items-center gap-2 text-xs ink-muted mb-3">
              {note.date && (
                <>
                  <CalendarDays size={14} aria-hidden="true" />
                  <span className="font-mono">{note.date}</span>
                </>
              )}
              <BookOpen size={14} className="ms-auto accent-sky" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold ink-primary group-hover:accent-sky-text transition-colors mb-2">
              {note.title}
            </h3>
            {note.summary && (
              <p className="text-sm ink-secondary leading-relaxed flex-grow">{note.summary}</p>
            )}
            {note.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-subtle-theme">
                {note.tags.map((tag) => (
                  <span key={tag} className="pill-neutral rounded-full px-2.5 py-0.5 text-[11px] font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <Link
          to={basePath}
          className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full pill-sky pill-sky-interactive text-sm font-bold transition-colors"
        >
          <span>{ar ? 'عرض جميع الملاحظات' : 'View all notes'}</span>
          <ArrowIcon size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};

export default NotesSection;
