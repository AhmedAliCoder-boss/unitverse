import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from "@vercel/analytics/react"
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
// Set the opening image
const openGraphImage = document.querySelector('meta[property="og:image"]')
if (openGraphImage) {
  openGraphImage.content = '/images/unitverse logo2.png'
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
