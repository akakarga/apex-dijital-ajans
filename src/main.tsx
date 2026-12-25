import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const rootEl = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const basePrefix = import.meta.env.BASE_URL.replace(/\/+$/, '');
const rawPath = basePrefix && window.location.pathname.startsWith(basePrefix)
  ? window.location.pathname.slice(basePrefix.length)
  : window.location.pathname;
const currentPath = rawPath.replace(/\/+$/, '') || '/';

if (rootEl.hasChildNodes() && rootEl.dataset.prerenderPath === currentPath) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
