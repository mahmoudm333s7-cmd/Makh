import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col font-body selection:bg-teal-400/30 selection:text-teal-300">
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
