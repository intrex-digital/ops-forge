import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@/app/App';
import '@/lib/fonts.css';
import '@/lib/theme.css';

const container = document.getElementById('root');
if (!container) {
  throw new Error('The renderer root element is missing.');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
