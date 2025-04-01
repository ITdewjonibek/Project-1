import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import botstra
import './App.css'
import { useBootstrapPrefix } from 'react-bootstrap/esm/ThemeProvider'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  
  </StrictMode>,
)
