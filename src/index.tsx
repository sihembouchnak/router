import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Point d'entrée: on monte `App` dans le `root`.
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
