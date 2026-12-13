import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';

const SkipLink = () => {
  const { lang } = useAppContext();
  return (
    <a href="#main-content" className="skip-link">
      {lang === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}
    </a>
  );
};

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col font-body selection:bg-teal-400/30 selection:text-teal-300">
        <SkipLink />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
