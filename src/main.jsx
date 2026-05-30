import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { registerSW } from 'virtual:pwa-register'
import unitverseLogo2 from '../public/unitverse logo2.png'
import unitverseLogo from '../public/unitverse logo.png'

// Set the manifest icon
const manifestLink = document.querySelector('link[rel="manifest"]')
if (manifestLink) {
  manifestLink.href = unitverseLogo
}

// Set the opening image
const openGraphImage = document.querySelector('meta[property="og:image"]')
if (openGraphImage) {
  openGraphImage.content = unitverseLogo2
}

// Register service worker for PWA
const updateSW = registerSW({
  onNeedRefresh() {
    if (confirm('New content available. Reload?')) {
      updateSW(true)
    }
  },
  onOfflineReady() {
    console.log('App is ready for offline use')
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
