import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import MiseApp from './MiseLuxury.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MiseApp />
  </StrictMode>
)
