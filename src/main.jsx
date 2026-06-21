/**
 * main.jsx
 * Application entry point.
 * Mounts React app with ErrorBoundary for global error catching.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';

// Import global styles
import './styles/global.css';
import './styles/components.css';
import './styles/responsive.css';

// Mount the application
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error(
    '[main.jsx] Could not find #root element. Ensure index.html contains <div id="root"></div>.'
  );
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
