import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Dna } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const NotFound = () => {
  const { lang } = useAppContext();
  const isAr = lang === 'ar';

  return (
    <section
      id="not-found"
      className="min-h-[68vh] flex items-center justify-center px-4 py-16 text-center"
    >
      <Helmet htmlAttributes={{ lang, dir: isAr ? 'rtl' : 'ltr' }}>
        <title>{isAr ? 'الصفحة غير موجودة (404) | محمود خلف الله' : 'Page Not Found (404) | Mahmoud KhalafAllah'}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="glass-panel border-sky-theme max-w-xl w-full p-8 sm:p-10 flex flex-col items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-sky-soft border border-sky-theme flex items-center justify-center">
          <Dna className="w-8 h-8 accent-sky" aria-hidden="true" />
        </div>
        <p className="font-mono text-sm pill-sky px-3 py-1 rounded-full">404</p>
        <h1 className="text-2xl sm:text-3xl font-heading font-bold ink-primary">
          {isAr ? 'هذه الصفحة غير موجودة' : 'Page not found'}
        </h1>
        <p className="ink-secondary text-sm sm:text-base leading-relaxed">
          {isAr
            ? 'الرابط الذي طلبته غير متاح أو ربما تم نقله. يمكنك العودة إلى الصفحة الرئيسية باللغة العربية أو الإنجليزية.'
            : 'The URL you requested does not exist or may have moved. You can return to the English or Arabic portfolio homepage.'}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center min-h-11 gap-2 px-5 py-2.5 rounded-full btn-primary-teal text-sm font-bold transition-all"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>English Home</span>
          </Link>
          <Link
            to="/ar/"
            className="inline-flex items-center justify-center min-h-11 gap-2 px-5 py-2.5 rounded-full btn-secondary-sky text-sm font-bold transition-all"
          >
            <span>الرئيسية بالعربية</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
