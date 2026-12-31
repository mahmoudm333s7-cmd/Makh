import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider, useAppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import NotesPage from './pages/NotesPage';
import NotFound from './pages/NotFound';
import BioBackground from './components/BioBackground';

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
        <div className="relative isolate min-h-screen">
          <BioBackground />
          <div className="relative z-10 min-h-screen flex flex-col font-body selection:bg-blue-400/30 selection:text-blue-100">
          <SkipLink />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-grow pt-20 print:pt-0">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/ar" element={<Home />} />
              <Route path="/ar/" element={<Home />} />
              <Route path="/notes" element={<NotesPage />} />
              <Route path="/notes/" element={<NotesPage />} />
              <Route path="/notes/:slug" element={<NotesPage />} />
              <Route path="/notes/:slug/" element={<NotesPage />} />
              <Route path="/ar/notes" element={<NotesPage />} />
              <Route path="/ar/notes/" element={<NotesPage />} />
              <Route path="/ar/notes/:slug" element={<NotesPage />} />
              <Route path="/ar/notes/:slug/" element={<NotesPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          </div>
        </div>
      </AppProvider>
    </MotionConfig>
  );
}

export default App;
