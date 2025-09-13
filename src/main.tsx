import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App, { Marcador, Ranking, Lista, Reloj } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App /> 
    <Ranking />
    <Marcador />
    <Lista />
    <Reloj />
  </StrictMode>,
)
