import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { syncCalendarRadiusCssVariable } from './components/ui/shared/fieldStyles'
import { syncDefaultRadiusCssVariable } from './components/ui/shared/radius'
import './index.css'
import { handleNetworkFailureRedirect } from './services/networkInterceptor.ts'

syncDefaultRadiusCssVariable()
syncCalendarRadiusCssVariable()

// If styles are confirmed loaded, ensure root is visible
if (typeof window !== 'undefined') {
  const checkStyles = () => {
    try {
      const isLoaded = window.getComputedStyle(document.documentElement).getPropertyValue('--rc-styles-loaded').trim() === '1';
      if (isLoaded) {
        document.documentElement.classList.add('rc-styles-ready');
        document.getElementById('root')?.classList.add('rc-styles-ready');
      }
    } catch {
      // ignore
    }
  };
  checkStyles();
}

// Handle dynamic chunk load errors (e.g. lost network during chunk loading or deployment updates)
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  handleNetworkFailureRedirect();
});

createRoot(document.getElementById('root')!).render(<App />)
