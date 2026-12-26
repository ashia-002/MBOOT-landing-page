import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';

// Legacy page script declares global lexical state; avoid StrictMode's dev-only
// mount/unmount/remount cycle so the classic script is initialized exactly once.
createRoot(document.getElementById('root')).render(<App />);
