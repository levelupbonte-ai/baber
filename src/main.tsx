import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Pages and the 404 are chosen inside App (src/lib/router.tsx).
createRoot(document.getElementById('root')!).render(<App />);
