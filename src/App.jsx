import { useState } from 'react'
import './App.css'

const business = {
  google: 'https://share.google/KBDayJJEQJf9WlLSf',
  whatsapp: '', // Número internacional sin +, pendiente de confirmar
  address: '',
  hours: '',
}
const assets = import.meta.glob('./assets/**/*.{png,jpg,jpeg,webp,svg,PNG,JPG,JPEG,WEBP}', { eager: true, query: '?url', import: 'default' })
const logo = Object.entries(assets).find(([path]) => /logo|mansilla/i.test(path))?.[1]
const photos = Object.entries(assets).filter(([path]) => /\/(taller|trabajo|hero|foto|motor)[^/]*\.(jpg|jpeg|webp|png)$/i.test(path) && !/logo/i.test(path))
const services = [
  ['01', 'Distribución', 'Cambio de correas, tensores y componentes del sistema de distribución. Prevení daños importantes en el motor.'],
  ['02', 'Embrague', 'Diagnóstico y reparación de problemas de embrague. Recuperá una conducción suave y precisa.'],
  ['03', 'Frenos', 'Revisión y reparación del sistema de frenado. La seguridad no admite improvisaciones.'],
  ['04', 'Motor', 'Diagnóstico de fallas, consumo de aceite, pérdida de potencia y reparaciones de motor.'],
  ['05', 'Diagnóstico', 'Buscamos el origen de la falla para definir qué intervención necesita tu vehículo.'],
  ['06', 'Mantenimiento', 'Service y mantenimiento preventivo según las necesidades de tu auto o camioneta.'],
]
const questions = [
  ['¿Cómo solicito un turno?', 'Contanos qué vehículo tenés y qué necesitás. Coordinamos la disponibilidad y los próximos pasos.'],
  ['¿Puedo consultar por una falla que no pudieron resolver?', 'Sí. Compartinos los síntomas y los trabajos realizados anteriormente para evaluar el caso.'],
  ['¿Atienden fuera de horario?', 'Recibimos consultas por emergencias fuera del horario habitual, sujetas a disponibilidad.'],
  ['¿Puedo llevar un auto antes de comprarlo?', 'Sí. Coordiná una revisión precompra para conocer su estado mecánico antes de decidir.'],
]
function Arrow(){return <span aria-hidden="true">↗</span>}
function Brand(){const [failed,setFailed]=useState(false);return <a className="brand" href="#inicio" aria-label="Mecánica Mansilla, inicio">{!failed ? <img src={logo || import.meta.env.BASE_URL+'logo.png'} alt="Mecánica Mansilla" onError={()=>setFailed(true)} /> : <span className="brand-fallback"><small>MECÁNICA</small>MANSILLA</span>}</a>}
function App() {
  const [menu,setMenu]=useState(false)
  const [reason,setReason]=useState('Consulta general')
  const [copied,setCopied]=useState(false)
  function contact(value){setReason(value);setMenu(false);setCopied(false)}
  const message = 'Hola, Mecánica Mansilla. Quisiera consultar por '+reason.toLowerCase()+'. Mi vehículo es: '
  const href=business.whatsapp ? 'https://wa.me/'+business.whatsapp+'?text='+encodeURIComponent(message) : business.google
  return (
    <>
      <header className="header"><div className="wrap nav"><Brand/><nav aria-label="Navegación" className={menu?'nav-links open':'nav-links'}>{[['Servicios','servicios'],['Cómo trabajamos','criterio'],['Contacto','contacto']].map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav><a className="btn nav-cta" href="#contacto" onClick={()=>contact('Turno')}>Solicitar turno <Arrow/></a><button className="menu" aria-label="Menú" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button></div></header>
      <main id="inicio">
        <section className={'hero '+(photos.length?'has-photo':'')} style={photos.length?{backgroundImage:'linear-gradient(90deg,#080a09 5%,#080a09c9 50%,#080a0933),url("'+photos[0][1]+'")'}:undefined}>
          <div className="wrap hero-inner"><div className="eyebrow"><span/> MECÁNICA AUTOMOTRIZ · AUTOS Y CAMIONETAS</div><h1>ENTENDER LA FALLA.<br/><em>ENCONTRAR LA<br className="desktop-break"/> SOLUCIÓN.</em></h1><p>Diagnóstico con criterio, mantenimiento y reparaciones para quienes quieren cuidar su vehículo de verdad.</p><div className="actions"><a className="btn" href="#contacto" onClick={()=>contact('Turno')}>Consultar por mi vehículo <Arrow/></a><a className="btn outline" href="#servicios">Ver servicios ↓</a></div></div>
          <div className="wrap hero-bottom"><span>01 / Diagnóstico</span><span>02 / Reparación</span><span>03 / Mantenimiento</span></div>
        </section>
        <section className="trust"><div className="wrap trust-grid">{[['01','Criterio técnico'],['02','Comunicación clara'],['03','Compromiso con el trabajo']].map(([n,t])=><div key={n}><span>{n}</span><strong>{t}</strong></div>)}</div></section>
        <section className="section wrap" id="servicios"><div className="section-head"><div><div className="eyebrow"><span/> SERVICIOS</div><h2>LO IMPORTANTE,<br/> <em>BIEN HECHO.</em></h2></div><p>Desde el mantenimiento programado hasta las reparaciones más complejas. Cuidamos lo que hace funcionar tu vehículo.</p></div><div className="services">{services.map(([n,t,d])=><article className="service" key={n}><div className="service-top"><span>{n} /</span><span className="mark">+</span></div><h3>{t}</h3><p>{d}</p><a href="#contacto" onClick={()=>contact(t)}>Consultar <Arrow/></a></article>)}</div></section>
        <section className="section wrap offers"><article className="offer prebuy"><div className="eyebrow"><span/> REVISIÓN PRECOMPRA</div><h2>ANTES DE COMPRAR,<br/><em>CONOCÉ EL AUTO.</em></h2><p>Una revisión mecánica puede ayudarte a detectar problemas y tomar una decisión con más información. Coordiná una inspección antes de cerrar la compra.</p><a className="btn" href="#contacto" onClick={()=>contact('Revisión precompra')}>Coordinar revisión <Arrow/></a><span className="watermark" aria-hidden="true">01</span></article><article className="offer emergency"><div><div className="eyebrow"><span/> EMERGENCIAS MECÁNICAS</div><h2>¿TE QUEDASTE<br/>CON EL AUTO?</h2><p>Consultanos también fuera del horario habitual. Atención sujeta a disponibilidad.</p></div><a className="btn dark" href="#contacto" onClick={()=>contact('Emergencia mecánica')}>Consultar por emergencia <Arrow/></a></article></section>
        <section className="method" id="criterio"><div className="wrap method-grid"><div><div className="eyebrow"><span/> NUESTRA FORMA DE TRABAJAR</div><h2>NO ES CAMBIAR PIEZAS.<br/><em>ES ENTENDER QUÉ PASA.</em></h2><p>Una falla que vuelve a aparecer merece una mirada más profunda. Buscamos la causa, evaluamos las alternativas y te explicamos qué necesita tu vehículo.</p><a className="btn outline" href="#contacto" onClick={()=>contact('Diagnóstico de una falla recurrente')}>Consultar por una falla <Arrow/></a></div><div className="steps">{[['01','Escuchar y revisar','Conocer los síntomas y el historial del vehículo.'],['02','Encontrar la causa','Evaluar la falla antes de definir la reparación.'],['03','Acordar y resolver','Comunicar los próximos pasos y realizar el trabajo acordado.']].map(([n,t,d])=><div className="step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div></div></section>
        {photos.length>1 && <section className="section wrap"><div className="eyebrow"><span/> DESDE EL TALLER</div><h2>TRABAJO REAL.</h2><div className="gallery">{photos.slice(1).map(([path,url])=><img key={path} src={url} alt="Fotografía del taller Mecánica Mansilla" loading="lazy"/>)}</div></section>}
        <section className="section wrap review"><div><div className="eyebrow"><span/> OPINIONES</div><h2>LA CONFIANZA<br/><em>SE DEMUESTRA.</em></h2><p>Conocé las experiencias de quienes ya visitaron el taller.</p></div><a className="btn outline" href={business.google} target="_blank" rel="noreferrer">Ver opiniones en Google <Arrow/></a></section>
        <section className="section wrap faq"><div><div className="eyebrow"><span/> CONSULTAS FRECUENTES</div><h2>ANTES DE VENIR.</h2></div><div>{questions.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>
        <section className="contact" id="contacto"><div className="wrap contact-grid"><div><div className="eyebrow"><span/> CONTACTO</div><h2>HABLEMOS DE<br/><em>TU VEHÍCULO.</em></h2><p>Contanos qué necesitás y coordinamos el próximo paso.</p>{business.address&&<p>{business.address}</p>}{business.hours&&<p>{business.hours}</p>}<a className="map-link" href={business.google} target="_blank" rel="noreferrer">Ver ubicación y datos del taller en Google <Arrow/></a></div><div className="contact-panel"><label htmlFor="reason">Motivo de consulta</label><select id="reason" value={reason} onChange={e=>contact(e.target.value)}>{[...new Set(['Consulta general','Turno',...services.map(s=>s[1]),'Revisión precompra','Emergencia mecánica','Diagnóstico de una falla recurrente',reason])].map(t=><option key={t}>{t}</option>)}</select><p className="message">{message}</p><a className="btn" href={href} target="_blank" rel="noreferrer">{business.whatsapp?'Enviar por WhatsApp':'Contactar desde Google'} <Arrow/></a>{!business.whatsapp&&<button className="copy" onClick={async()=>{try{await navigator.clipboard.writeText(message);setCopied(true)}catch{setCopied(false)}}}>{copied?'Mensaje copiado':'Copiar mensaje de consulta'}</button>}</div></div></section>
      </main><footer><div className="wrap footer"><Brand/><span>© {new Date().getFullYear()} Mecánica Mansilla</span><a href={business.google} target="_blank" rel="noreferrer">Google Maps <Arrow/></a></div></footer><a className="floating" href="#contacto" onClick={()=>contact('Consulta general')} aria-label="Consultar al taller">Consultar <Arrow/></a>
    </>
  )
}
export default App
