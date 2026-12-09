import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { syncCalendarRadiusCssVariable } from './components/ui/shared/fieldStyles'
import { syncDefaultRadiusCssVariable } from './components/ui/shared/radius'
import './index.css'

syncDefaultRadiusCssVariable()
syncCalendarRadiusCssVariable()

createRoot(document.getElementById('root')!).render(<App />)
