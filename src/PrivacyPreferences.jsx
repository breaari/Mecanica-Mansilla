import { useState } from 'react'

const KEY = 'mansilla_privacy_v1'
const defaults = { analytics: false, ads: false }

function readPreferences() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY))
    if (value && typeof value.analytics === 'boolean' && typeof value.ads === 'boolean') return value
  } catch { /* Storage may be unavailable. */ }
  return null
}

export default function PrivacyPreferences() {
  const [saved, setSaved] = useState(readPreferences)
  const [draft, setDraft] = useState(() => readPreferences() || defaults)
  const [expanded, setExpanded] = useState(false)
  const [open, setOpen] = useState(false)
  const [policy, setPolicy] = useState(false)
  const visible = !saved || open

  function save(value) {
    const previous = saved
    try { localStorage.setItem(KEY, JSON.stringify(value)) } catch { /* Keep choice in memory. */ }
    window.mansillaConsent?.apply(value)
    setSaved(value)
    setDraft(value)
    setOpen(false)
    setExpanded(false)
    setPolicy(false)
    // A reload stops already-loaded third-party scripts when permission is withdrawn.
    if (previous && ((previous.analytics && !value.analytics) || (previous.ads && !value.ads))) {
      try { if (localStorage.getItem(KEY)) window.location.reload() } catch { /* Consent update remains applied. */ }
    }
  }

  return <>
    <div className="privacy-footer">
      <button type="button" onClick={() => { setPolicy(true) }}>Política de privacidad</button>
      <button type="button" onClick={() => { setDraft(saved || defaults); setExpanded(true); setOpen(true) }}>Preferencias de cookies</button>
    </div>
    {visible && <aside className="privacy-notice" aria-label="Preferencias de privacidad">
      <h2>Tu privacidad</h2>
      <p>Usamos tecnologías de medición opcionales para mejorar el sitio y evaluar nuestras campañas. Podés aceptar, rechazar o elegir tus preferencias.</p>
      <button type="button" className="privacy-link" onClick={() => setPolicy(true)}>Política de privacidad</button>
      {expanded && <div className="privacy-options">
        <label><input type="checkbox" checked={draft.analytics} onChange={e => setDraft({...draft, analytics:e.target.checked})}/><span><strong>Analítica</strong><small>Google Analytics y Microsoft Clarity: visitas, interacciones y experiencia de navegación.</small></span></label>
        <label><input type="checkbox" checked={draft.ads} onChange={e => setDraft({...draft, ads:e.target.checked})}/><span><strong>Publicidad</strong><small>Medición y personalización de campañas de Google Ads, cuando se configure.</small></span></label>
      </div>}
      <div className="privacy-actions">
        <button type="button" onClick={() => save(defaults)}>Rechazar todo</button>
        <button type="button" onClick={() => save({analytics:true, ads:true})}>Aceptar todo</button>
      </div>
      {expanded ? <button type="button" className="privacy-link" onClick={() => save(draft)}>Guardar preferencias</button> : <button type="button" className="privacy-link" onClick={() => setExpanded(true)}>Configurar preferencias</button>}
      {saved && <button type="button" className="privacy-link" onClick={() => {setOpen(false);setExpanded(false)}}>Cerrar sin cambios</button>}
    </aside>}
    {policy && <div className="privacy-policy-overlay" onClick={() => setPolicy(false)}>
      <section className="privacy-policy" role="dialog" aria-modal="false" aria-labelledby="privacy-policy-title" onClick={e => e.stopPropagation()}>
        <h2 id="privacy-policy-title">Política de privacidad</h2>
        <p>Mecánica Mansilla, Mariano Acosta 2561, Mar del Plata, Argentina, gestiona este sitio para informar sobre sus servicios y facilitar el contacto directo.</p>
        <h3>Datos y finalidades</h3><p>El sitio permite llamar o abrir WhatsApp. Si nos contactás, utilizamos los datos que compartas para responder tu consulta y coordinar la atención. No solicitamos datos personales mediante formularios en esta página.</p>
        <h3>Medición opcional</h3><p>Con tu autorización, Google Analytics puede medir visitas e interacciones y Microsoft Clarity puede analizar clics, desplazamientos y grabaciones de navegación. Si autorizás publicidad, Google Ads podrá medir y personalizar campañas cuando se habilite. Estos proveedores pueden procesar identificadores, datos del dispositivo y navegación fuera de Argentina, según sus políticas.</p>
        <p>Guardamos tu elección de privacidad en el navegador. Los datos de medición se conservan según la configuración de cada proveedor. Los enlaces a WhatsApp, Google Maps y otros servicios externos se rigen por sus propias políticas; el mapa integrado también puede comunicar datos técnicos a Google al cargar.</p>
        <h3>Tus preferencias y derechos</h3><p>Podés rechazar la medición sin perder acceso a los servicios, modificar tu elección desde el footer y solicitar acceso, rectificación o supresión de tus datos contactándonos al <a href="tel:+5492235311106">223 531 1106</a>. La Agencia de Acceso a la Información Pública es la autoridad argentina de protección de datos.</p>
        <p><a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noreferrer">Privacidad de Google</a> · <a href="https://privacy.microsoft.com/es-es/privacystatement" target="_blank" rel="noreferrer">Privacidad de Microsoft</a></p>
        <button type="button" className="btn primary" onClick={() => setPolicy(false)}>Cerrar</button>
      </section>
    </div>}
  </>
}
