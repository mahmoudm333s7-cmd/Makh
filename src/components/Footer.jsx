import React from 'react';
import { Mail, Linkedin, Github, Globe, FolderOpen } from 'lucide-react';

const MONTH_NAMES = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
};

const BUILD_DATE = typeof __BUILD_DATE__ !== 'undefined' ? __BUILD_DATE__ : '';

const formatBuildDate = (iso, lang) => {
  const [year, month, day] = String(iso).split('-');
  const monthName = MONTH_NAMES[lang]?.[Number(month) - 1];
  if (!year || !monthName || !day) return '';
  return `${Number(day)} ${monthName} ${year}`;
};

const getFooterIcon = (platform = '') => {
  if (/linkedin/i.test(platform)) return <Linkedin size={16} aria-hidden="true" />;
  if (/github/i.test(platform)) return <Github size={16} aria-hidden="true" />;
  if (/repo/i.test(platform)) return <FolderOpen size={16} aria-hidden="true" />;
  return <Globe size={16} aria-hidden="true" />;
};

const Footer = ({ data, lang }) => {
  const buildYear = BUILD_DATE ? BUILD_DATE.slice(0, 4) : new Date().getFullYear();
  const formattedBuildDate = formatBuildDate(BUILD_DATE, lang);
  const buildDateLabel = formattedBuildDate
    ? (lang === 'ar' ? `آخر تحديث: ${formattedBuildDate}` : `Last updated: ${formattedBuildDate}`)
    : '';

  return (
    <footer className="px-4">
      <div className="max-w-6xl mx-auto border-t border-subtle-theme pt-8 flex flex-col items-center gap-4 text-center">
        <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-1">
          <a
            href={`mailto:${data.contact.academicEmail}`}
            className="inline-flex items-center gap-2 min-h-10 ink-secondary hover:accent-teal-text font-mono text-xs sm:text-sm break-all transition-colors"
          >
            <Mail size={16} className="accent-teal shrink-0" aria-hidden="true" />
            <span>{data.contact.academicEmail}</span>
          </a>
          {data.contact.social.map((s, i) => (
            <a
              key={i}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-10 ink-secondary hover:accent-sky-text text-xs sm:text-sm transition-colors"
            >
              {getFooterIcon(s.platform)}
              <span>{s.platform}</span>
            </a>
          ))}
        </div>

        <div className="ink-muted font-mono text-xs flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
          <p>© {buildYear} {data.hero.name}. {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}</p>
          {buildDateLabel && (
            <>
              <span className="hidden sm:inline ink-faint" aria-hidden="true">|</span>
              <p>{buildDateLabel}</p>
            </>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
