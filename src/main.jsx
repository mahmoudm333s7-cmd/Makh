import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import './index.css';

const rootElement = document.getElementById('root');
const app = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);

if (rootElement.hasChildNodes() && rootElement.innerHTML.trim() !== '<!--app-html-->') {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}

// The boot loader is painted from index.html so the first paint is never blank.
// The page is prerendered, so the real content is already in the HTML behind it:
// the loader is a short brand moment, not a wait for data. Take it away as soon
// as React has committed, with a floor so it does not flash.
const bootStart = Date.now();
const dismissBootLoader = () => {
  const loader = document.getElementById('boot-loader');
  if (!loader || loader.classList.contains('is-hidden')) return;
  loader.classList.add('is-hidden');
  loader.setAttribute('aria-hidden', 'true');
  window.setTimeout(() => loader.remove(), 420);
};
const scheduleBootDismiss = () => {
  const minimumVisible = 450;
  window.setTimeout(dismissBootLoader, Math.max(0, minimumVisible - (Date.now() - bootStart)));
};
requestAnimationFrame(() => requestAnimationFrame(scheduleBootDismiss));
// Hard cap: the loader never outlives a slow or stuck script.
window.setTimeout(dismissBootLoader, 1200);
