import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './components/App.tsx';
import './index.css';

const container = document.getElementById('root')!;
const app = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
);
if (container.dataset.prerendered === "true") hydrateRoot(container, app);
else createRoot(container).render(app);
