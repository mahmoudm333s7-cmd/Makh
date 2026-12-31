import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { getNoteBySlug, getNotes } from '../utils/notesLoader';
import NotFound from './NotFound';

const SITE_ORIGIN = String(import.meta.env.VITE_SITE_URL || 'https://mahmoud-khalafallah.vercel.app').replace(/\/+$/, '');

const NotesPage = () => {
  const { lang } = useAppContext();
  const { slug } = useParams();
  const isAr = lang === 'ar';
  const basePath = isAr ? '/ar/notes/' : '/notes/';
  const homePath = isAr ? '/ar/' : '/';
  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const notes = getNotes(lang);

  if (slug) {
    const note = getNoteBySlug(lang, slug);
    if (!note) return <NotFound />;

    const canonicalUrl = `${SITE_ORIGIN}${basePath}${note.slug}/`;
    return (
      <article className="max-w-3xl mx-auto px-4 py-12 sm:py-16 w-full">
        <Helmet htmlAttributes={{ lang, dir: isAr ? 'rtl' : 'ltr' }}>
          <title>{`${note.title} | ${isAr ? 'ملاحظات' : 'Notes'}`}</title>
          {note.summary && <meta name="description" content={note.summary} />}
          <link rel="canonical" href={canonicalUrl} />
        </Helmet>

        <Link
          to={basePath}
          className="inline-flex items-center gap-2 text-sm font-semibold accent-sky hover:accent-teal-text mb-8"
        >
          <BackIcon size={16} aria-hidden="true" />
          <span>{isAr ? 'العودة إلى الملاحظات' : 'Back to Notes'}</span>
        </Link>

        <header className="mb-8 pb-6 border-b border-subtle-theme">
          {note.date && (
            <div className="inline-flex items-center gap-2 text-xs font-mono ink-muted mb-3">
              <CalendarDays size={14} aria-hidden="true" />
              <time dateTime={note.date}>{note.date}</time>
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl font-heading font-bold ink-primary leading-tight mb-3">
            {note.title}
          </h1>
          {note.summary && (
            <p className="text-base ink-secondary leading-relaxed">{note.summary}</p>
          )}
          {note.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {note.tags.map((tag) => (
                <span key={tag} className="pill-neutral rounded-full px-2.5 py-0.5 text-xs font-mono">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <div
          className="space-y-4 text-sm sm:text-base"
          dangerouslySetInnerHTML={{ __html: note.html }}
        />
      </article>
    );
  }

  const canonicalUrl = `${SITE_ORIGIN}${basePath}`;
  return (
    <section id="notes-index" className="max-w-5xl mx-auto px-4 py-12 sm:py-16 w-full">
      <Helmet htmlAttributes={{ lang, dir: isAr ? 'rtl' : 'ltr' }}>
        <title>{isAr ? 'الملاحظات | محمود خلف الله' : 'Notes | Mahmoud KhalafAllah'}</title>
        <link rel="canonical" href={canonicalUrl} />
        {notes.length === 0 && <meta name="robots" content="noindex" />}
      </Helmet>

      <Link
        to={homePath}
        className="inline-flex items-center gap-2 text-sm font-semibold accent-sky hover:accent-teal-text mb-8"
      >
        <BackIcon size={16} aria-hidden="true" />
        <span>{isAr ? 'العودة إلى الرئيسية' : 'Back to Home'}</span>
      </Link>

      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold ink-primary mb-3">
          {isAr ? 'الملاحظات' : 'Notes'}
        </h1>
        <p className="ink-secondary text-base">
          {isAr
            ? 'مساحة لنشر ملاحظات تقنية من ملفات Markdown داخل content/notes/ar/.'
            : 'Technical notes generated from Markdown files in content/notes/en/.'}
        </p>
      </header>

      {notes.length === 0 ? (
        <div className="glass-panel border-subtle-theme p-8 text-center flex flex-col items-center gap-3">
          <BookOpen className="w-8 h-8 accent-sky" aria-hidden="true" />
          <p className="ink-primary font-semibold">
            {isAr ? 'لم تُنشَر أي ملاحظات بعد.' : 'No notes published yet.'}
          </p>
          <p className="ink-muted text-sm max-w-md">
            {isAr
              ? 'ستظهر الملاحظات هنا تلقائيًا وتُضاف إلى خريطة الموقع عند إضافة أول ملف Markdown.'
              : 'Notes will appear here and be added to sitemap.xml automatically once your first Markdown file is added.'}
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {notes.map((note) => (
            <Link
              key={note.slug}
              to={`${basePath}${note.slug}/`}
              className="glass-panel p-6 border-sky-theme hover:border-sky-theme-strong transition-colors flex flex-col"
            >
              {note.date && (
                <div className="inline-flex items-center gap-2 text-xs font-mono ink-muted mb-3">
                  <CalendarDays size={14} aria-hidden="true" />
                  <time dateTime={note.date}>{note.date}</time>
                </div>
              )}
              <h2 className="text-xl font-bold ink-primary mb-2">{note.title}</h2>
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
      )}
    </section>
  );
};

export default NotesPage;
