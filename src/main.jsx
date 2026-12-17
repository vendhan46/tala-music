import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
/* Design tokens and shared UI primitives load first; component files only add layout. */
import './styles/global.css'
import './components/ui/ui.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
