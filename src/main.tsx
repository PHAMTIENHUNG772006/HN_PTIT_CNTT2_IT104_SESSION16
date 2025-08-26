import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import './userForm.cssim
import App from './App.tsx'
import "./productList.css"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
