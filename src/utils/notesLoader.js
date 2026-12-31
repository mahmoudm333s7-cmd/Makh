import { collectNotesFromModules } from './notes';

// Eagerly bundle any author-written Markdown notes in content/notes/{en,ar}/*.md.
// When those folders are empty, no notes are shown in the UI or navigation.
const rawModules = import.meta.glob('/content/notes/{en,ar}/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const NOTES_BY_LANG = collectNotesFromModules(rawModules);

export const getNotes = (lang = 'en') => NOTES_BY_LANG[lang] || [];

export const getNoteBySlug = (lang = 'en', slug = '') => (
  getNotes(lang).find((note) => note.slug === slug) || null
);

export const hasAnyNotes = (lang = 'en') => getNotes(lang).length > 0;
