import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { SmallProjects } from '@/components/site/SmallProjects';
import '@/components/site/site.css';

createRoot(document.getElementById('root')!).render(<StrictMode><SmallProjects /></StrictMode>);
