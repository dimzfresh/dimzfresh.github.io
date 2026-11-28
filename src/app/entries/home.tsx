import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/app/styles/base.css';
import { HomePage } from '@/pages/home';

const root = document.getElementById('root');
if (!root) throw new Error('#root is missing in index.html');

createRoot(root).render(
  <StrictMode>
    <HomePage />
  </StrictMode>,
);
