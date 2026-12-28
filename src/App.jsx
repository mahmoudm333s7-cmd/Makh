import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider, useAppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';

const SkipLink = () => {
  const { lang } = useAppContext();
  return (
    <a href="#main-content" className="skip-link print-hidden">
      {lang === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}
    </a>
  );
};

function App({ initialLang = 'en' }) {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider initialLang={initialLang}>
        <div className="min-h-screen flex flex-col font-body selection:bg-violet-400/30 selection:text-violet-200">
          <SkipLink />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-grow pt-20 print:pt-0">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/ar" element={<Home />} />
              <Route path="/ar/" element={<Home />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
        </div>
      </AppProvider>
    </MotionConfig>
  );
}

export default App;
