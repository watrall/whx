import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/quicksand/latin-400.css';
import '@fontsource/quicksand/latin-ext-400.css';
import '@fontsource/quicksand/latin-500.css';
import '@fontsource/quicksand/latin-ext-500.css';
import '@fontsource/quicksand/latin-600.css';
import '@fontsource/quicksand/latin-ext-600.css';
import '@fontsource/quicksand/latin-700.css';
import '@fontsource/quicksand/latin-ext-700.css';
import 'flag-icons/css/flag-icons.min.css';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Root element not found');
}

createRoot(root).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
