import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { syncCalendarRadiusCssVariable } from './components/ui/shared/fieldStyles'
import { syncDefaultRadiusCssVariable } from './components/ui/shared/radius'
import './index.css'
import { handleNetworkFailureRedirect } from './services/networkInterceptor.ts'

syncDefaultRadiusCssVariable()
syncCalendarRadiusCssVariable()

// Handle dynamic chunk load errors (e.g. lost network during chunk loading or deployment updates)
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  handleNetworkFailureRedirect();
});

createRoot(document.getElementById('root')!).render(<App />)
