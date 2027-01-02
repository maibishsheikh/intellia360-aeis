import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/andika/400.css';
import '@fontsource/andika/700.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import './styles/variables.css';
import './styles/global.css';
import './styles/components.css';
import './styles/games.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
