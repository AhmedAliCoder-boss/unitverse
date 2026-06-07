import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { Workbox } from 'workbox-window'

// Set the opening image
const openGraphImage = document.querySelector('meta[property="og:image"]')
if (openGraphImage) {
  openGraphImage.content = '/images/unitverse logo2.png'
}

// Register service worker for PWA using Workbox Window
if ('serviceWorker' in navigator) {
  const wb = new Workbox('/sw.js')

  wb.addEventListener('installed', (event) => {
    if (event.isUpdate) {
      console.log('New content available. Refresh to update.')
    } else {
      console.log('App is ready for offline use.')
    }
  })

  wb.addEventListener('waiting', () => {
    console.log('A new service worker is waiting to activate.')
  })

  wb.register().catch((error) => {
    console.error('Service worker registration failed:', error)
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
