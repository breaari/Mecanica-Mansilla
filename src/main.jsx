import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Queue contact interactions for GTM; no visitor contact details are collected.
if (import.meta.env.PROD) {
  document.addEventListener('click', (event) => {
    if (!window.mansillaConsent?.allowsAnalytics()) return
    const link = event.target.closest?.('a')
    if (!link) return
    const href = link.getAttribute('href') || ''
    const channel = link.dataset.trackChannel || (href.startsWith('tel:') ? 'phone' : '')
    if (channel !== 'phone' && channel !== 'whatsapp') return
    const context = link.dataset.trackContext || 'footer'
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: channel === 'phone' ? 'click_llamar' : 'click_whatsapp',
      contact_channel: channel,
      contact_context: context,
      service: context.startsWith('service-') ? context.slice(8) : context === 'emergencias' ? 'emergencias' : 'general',
      section: context.startsWith('service-') ? 'servicios' : context,
    })
  }, true)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
