import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

window.addEventListener('error', (event) => {
  // Ignore Vite HMR errors as they are benign in this environment
  if (event.message?.includes('vite') || event.message?.includes('WebSocket')) {
    return;
  }
  
  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = `
      <div style="padding: 20px; color: red; font-family: sans-serif;">
        <h1>Erro de Runtime</h1>
        <pre>${event.message}</pre>
        <pre>${event.error?.stack || ''}</pre>
      </div>
    `;
  }
});

window.addEventListener('unhandledrejection', (event) => {
  // Ignore Vite HMR errors as they are benign in this environment
  const message = event.reason?.message || String(event.reason);
  if (message.includes('vite') || message.includes('WebSocket')) {
    event.preventDefault();
    return;
  }

  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = `
      <div style="padding: 20px; color: red; font-family: sans-serif;">
        <h1>Erro de Promessa Não Tratada</h1>
        <pre>${message}</pre>
        <pre>${event.reason?.stack || ''}</pre>
      </div>
    `;
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
