import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { NotFound } from './components/NotFound';
import './index.css';

// One-page site: any other address gets the 404 page.
const rawPath = (() => {
  try {
    return decodeURIComponent(window.location.pathname);
  } catch {
    return window.location.pathname;
  }
})();
const path = (rawPath.replace(/\/+$/, '') || '/').toLowerCase();
const known = path === '/' || path === '/index.html';

createRoot(document.getElementById('root')!).render(
  known ? (
    <App />
  ) : (
    <NotFound name="ESSNTL BARBERS" source="essntl" bg="#000" fg="#fff" accent="#fff" accentText="#000" />
  )
);
