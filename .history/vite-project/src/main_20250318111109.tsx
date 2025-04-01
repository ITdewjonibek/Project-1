import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import Apps from './App.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Apps/>
  </StrictMode>,
)
