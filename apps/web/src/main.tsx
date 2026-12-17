import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const RetroStatePreview =
  import.meta.env.DEV && location.pathname === '/dev/retro-states'
    ? lazy(() => import('./components/ui/RetroStatePreview'))
    : null;

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root not found in document');
}

createRoot(rootElement).render(
  <StrictMode>
    {RetroStatePreview ? (
      <Suspense fallback={null}>
        <RetroStatePreview />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
