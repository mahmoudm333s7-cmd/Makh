import React from 'react';
import { BookOpen, ArrowUpRight, CalendarDays } from 'lucide-react';
import SectionHeader from './SectionHeader';

const NOTES = {
  en: [
    {
      date: 'Lab note · 01',
      title: 'How I built a 186-test toolkit',
      summary: 'A practical look at turning small scientific and developer utilities into reliable tools: test design, edge cases, reproducibility, and clear outputs.',
      tags: ['Testing', 'JavaScript', 'Open source'],
    },
    {
      date: 'Bioinformatics note · 02',
      title: 'What FDR means in RNA-seq analysis',
      summary: 'Why thousands of simultaneous gene-level tests create false positives, and how the Benjamini–Hochberg procedure controls the expected false discovery rate.',
      tags: ['DESeq2', 'RNA-seq', 'Statistics'],
    },
  ],
  ar: [
    {
      date: 'ملاحظة معملية · 01',
      title: 'كيف بنيت مجموعة أدوات تضم 186 اختبارًا',
      summary: 'نظرة عملية على تحويل الأدوات العلمية والبرمجية الصغيرة إلى أدوات موثوقة: تصميم الاختبارات، والحالات الطرفية، وقابلية إعادة النتائج.',
      tags: ['Testing', 'JavaScript', 'Open source'],
    },
    {
      date: 'ملاحظة معلوماتية حيوية · 02',
      title: 'ما معنى FDR في تحليل RNA-seq؟',
      summary: 'لماذا يؤدي إجراء آلاف الاختبارات الجينية المتزامنة إلى نتائج إيجابية كاذبة، وكيف تساعد طريقة Benjamini–Hochberg في التحكم في معدل الاكتشافات الكاذبة.',
      tags: ['DESeq2', 'RNA-seq', 'Statistics'],
    },
  ],
};

const NotesSection = ({ lang }) => {
  const notes = NOTES[lang] || NOTES.en;
  const ar = lang === 'ar';

  return (
    <section id="notes" className="scroll-mt-28 max-w-6xl mx-auto px-4 w-full">
      <SectionHeader
        title={ar ? 'ملاحظات المختبر' : 'Notes / Lab Log'}
        subtitle={ar ? 'ملاحظات قصيرة عن البرمجة والبيولوجيا والمعلوماتية الحيوية.' : 'Short notes on software, biology, and bioinformatics.'}
        accent="sky"
        sectionId="notes"
        lang={lang}
      />
      <div className="grid md:grid-cols-2 gap-4">
        {notes.map((note) => (
          <article key={note.title} className="glass-panel p-5 sm:p-6 border-sky-theme flex flex-col">
            <div className="flex items-center gap-2 text-xs ink-muted mb-4">
              <CalendarDays size={14} aria-hidden="true" />
              <span>{note.date}</span>
              <BookOpen size={14} className="ms-auto accent-sky" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold ink-primary mb-3">{note.title}</h3>
            <p className="text-sm ink-secondary leading-relaxed flex-grow">{note.summary}</p>
            <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-subtle-theme">
              {note.tags.map((tag) => <span key={tag} className="pill-neutral rounded-full px-2.5 py-1 text-[11px] font-mono">{tag}</span>)}
            </div>
          </article>
        ))}
      </div>
      <p className="text-xs ink-faint mt-4 text-center">
        {ar ? 'ملاحظات تعليمية مختصرة؛ ستُضاف تدوينة جديدة بصورة دورية.' : 'Concise learning notes; new entries will be added regularly.'}
      </p>
    </section>
  );
};

export default NotesSection;
