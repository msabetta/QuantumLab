// Deprecated entry point. The project now uses src/main.jsx as the Vite entry. This file can be safely removed.

import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
