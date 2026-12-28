import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import './index.css';

const rootElement = document.getElementById('root');
const initialRouteLang = /^\/ar(\/|$)/i.test(window.location.pathname || '/') ? 'ar' : 'en';
const app = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App initialLang={initialRouteLang} />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);

if (rootElement.hasChildNodes() && rootElement.innerHTML.trim() !== '<!--app-html-->') {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}

// Keep the boot loader brief so prerendered content shows quickly without flashing.
const bootStart = Date.now();
const dismissBootLoader = () => {
  const loader = document.getElementById('boot-loader');
  if (!loader || loader.classList.contains('is-hidden')) return;
  loader.classList.add('is-hidden');
  loader.setAttribute('aria-hidden', 'true');
  window.setTimeout(() => loader.remove(), 320);
};
const scheduleBootDismiss = () => {
  const minimumVisible = 160;
  window.setTimeout(dismissBootLoader, Math.max(0, minimumVisible - (Date.now() - bootStart)));
};
requestAnimationFrame(() => requestAnimationFrame(scheduleBootDismiss));
// Hard cap: the loader never outlives a slow or stuck script.
window.setTimeout(dismissBootLoader, 900);
