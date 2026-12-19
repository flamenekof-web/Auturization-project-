import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { useAuthStore } from './store/authStore';
import './styles.css';

useAuthStore.getState().restore();

const container = document.getElementById('root');

if (container === null) {
  throw new Error('Контейнер #root не найден');
}

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);