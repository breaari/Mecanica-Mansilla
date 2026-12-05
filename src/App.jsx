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
  ['Distribución', 'Cambio de correas, tensores y componentes del sistema de distribución. Prevení daños importantes en el motor.'],
  ['Embrague', 'Diagnóstico y reparación de problemas de embrague. Recuperá una conducción suave y precisa.'],
  ['Frenos', 'Revisión y reparación del sistema de frenado. La seguridad no admite improvisaciones.'],
  ['Motor', 'Diagnóstico de fallas, consumo de aceite, pérdida de potencia y reparaciones de motor.'],
  ['Diagnóstico', 'Buscamos el origen de la falla para definir qué intervención necesita tu vehículo.'],
  ['Mantenimiento', 'Service y mantenimiento preventivo según las necesidades de tu auto o camioneta.'],
]
const reviews = [
  ['Juan Pablo Sdrigotti','Una atención excelente. Muy buen servicio, transparencia, calidad y precios accesibles. Recomendable 100%!!!!!'],
  ['Lautaro Anigstein','Excelente servicio. Me la pase renegando con el clio sin que nadie pudiera encontrar el fallo. Ya me lo soluciono y no...'],
  ['Valentino Priede','Le lleve mi v6 un lujo el pibe este'],
  ['Jeremias Gutierrez (Corvo)','Muy buena atención y servicio.'],
]
const localPhotos = import.meta.glob('/public/fotos/*.{jpeg,jpg,webp,png,JPEG,JPG}', {eager:true,query:'?url',import:'default'})
const photo = (name) => Object.entries(localPhotos).find(([p])=>p.includes(name))?.[1]
const questions = [
  ['¿Cómo solicito un turno?', 'Contanos qué vehículo tenés y qué necesitás. Coordinamos la disponibilidad y los próximos pasos.'],
  ['¿Puedo consultar por una falla que no pudieron resolver?', 'Sí. Compartinos los síntomas y los trabajos realizados anteriormente para evaluar el caso.'],
  ['¿Atienden fuera de horario?', 'Recibimos consultas por emergencias fuera del horario habitual, sujetas a disponibilidad.'],
  ['¿Puedo llevar un auto antes de comprarlo?', 'Sí. Coordiná una revisión precompra para conocer su estado mecánico antes de decidir.'],
]
function Brand(){const [failed,setFailed]=useState(false);return <a className="brand" href="#inicio" aria-label="Mecánica Mansilla, inicio">{!failed ? <img src={logo || import.meta.env.BASE_URL+'logo.png'} alt="Mecánica Mansilla" onError={()=>setFailed(true)} /> : <span className="brand-fallback"><small>MECÁNICA</small>MANSILLA</span>}</a>}
function App() {
  const [menu,setMenu]=useState(false)
  const [review,setReview]=useState(0)
  const [reason,setReason]=useState('Consulta general')
  const [copied,setCopied]=useState(false)
  function contact(value){setReason(value);setMenu(false);setCopied(false)}
  const message = 'Hola, Mecánica Mansilla. Quisiera consultar por '+reason.toLowerCase()+'. Mi vehículo es: '
  const href=business.whatsapp ? 'https://wa.me/'+business.whatsapp+'?text='+encodeURIComponent(message) : business.google
  return (
    <>
      <header className="header"><div className="wrap nav"><Brand/><nav aria-label="Navegación" className={menu?'nav-links open':'nav-links'}>{[['Servicios','servicios'],['Cómo trabajamos','criterio'],['Contacto','contacto']].map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav><a className="btn nav-cta" href="#contacto" onClick={()=>contact('Turno')}>Solicitar turno</a><button className="menu" aria-label="Menú" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button></div></header>
      <main id="inicio">
        <section className="hero">
          <div className="hero-visual">{(photo('3112') || photo('3104') || photos[0]?.[1]) && <img src={photo('3112') || photo('3104') || photos[0]?.[1]} alt="Trabajo sobre el motor en Mecánica Mansilla" fetchPriority="high"/>}</div>
          <div className="wrap hero-inner"><div className="hero-copy"><h1>MECÁNICA<br/>CON CRITERIO</h1><p>Diagnóstico, reparación y mantenimiento de autos y camionetas.</p><a className="btn" href="#contacto" onClick={()=>contact('Turno')}>Solicitar turno</a></div></div>
        </section>
        <div className="quick-services"><div className="wrap">{services.slice(0,4).map(([t])=><a key={t} href="#contacto" onClick={()=>contact(t)}>{t}</a>)}</div></div>
        
        <section className="section wrap" id="servicios">
          <div className="section-head"><h2>Servicios</h2><p>Desde el mantenimiento programado hasta las reparaciones más complejas.</p></div>
          <div className="service-layout"><div className="service-visual">{photo('3120') && <img src={photo('3120')} alt="Intervención mecánica en el taller" loading="lazy"/>}</div><div className="services">{services.map(([t,d])=><article className="service" key={t}><h3>{t}</h3><p>{d}</p><a href="#contacto" onClick={()=>contact(t)}>Consultar</a></article>)}</div></div>
        </section>
        <section className="offers">
          <article className="prebuy"><div className="offer-copy"><h2>¿Estás por<br/>comprar un auto?</h2><p>Coordiná una revisión mecánica precompra para conocer su estado antes de tomar una decisión.</p><a className="btn dark" href="#contacto" onClick={()=>contact('Revisión precompra')}>Coordinar revisión</a></div><div className="prebuy-visual">{photo('3127') && <img src={photo('3127')} alt="Vehículo en el taller con el capó abierto" loading="lazy"/>}</div></article>
          <article className="emergency"><div className="wrap emergency-inner"><div><h2>Emergencias mecánicas</h2><p>También fuera del horario habitual, sujeto a disponibilidad.</p></div><a className="btn dark" href="#contacto" onClick={()=>contact('Emergencia mecánica')}>Consultar disponibilidad</a></div></article>
        </section>
        <section className="method" id="criterio"><div className="wrap method-grid"><div className="method-photo">{photo('3136') && <img src={photo('3136')} alt="Diagnóstico electrónico en el taller" loading="lazy"/>}</div><div className="method-copy"><h2>¿No encontrás<br/>la falla?</h2><p>Una falla que vuelve a aparecer merece una mirada más profunda. Buscamos la causa, evaluamos las alternativas y te explicamos qué necesita tu vehículo.</p><a className="btn outline" href="#contacto" onClick={()=>contact('Diagnóstico de una falla recurrente')}>Consultar por una falla</a></div></div></section>
        <section className="section wrap work"><h2>Desde el taller</h2><div className="gallery">{['3104','3112','3155'].filter(n=>photo(n)).map(n=><img key={n} src={photo(n)} alt="Trabajo mecánico realizado en el taller" loading="lazy"/>)}</div></section>
        <section className="reviews"><div className="wrap review-layout"><div><h2>Lo que dicen nuestros clientes</h2><a className="review-link" href={business.google} target="_blank" rel="noreferrer">Ver opiniones en Google</a></div><div className="review-content"><blockquote key={review}>“{reviews[review][1]}”</blockquote><p>{reviews[review][0]} — Google</p><div className="review-controls" aria-label="Seleccionar reseña">{reviews.map(([name],i)=><button key={name} aria-label={'Leer reseña de '+name} aria-pressed={review===i} onClick={()=>setReview(i)} className={review===i?'active':''}/>)}</div></div></div></section>
        <section className="section wrap faq"><div><h2>Preguntas frecuentes</h2></div><div>{questions.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>
        <section className="contact" id="contacto"><div className="wrap contact-grid"><div>{photo("3123") && <img className="shop-photo" src={photo("3123")} alt="Frente de Mecánica Mansilla" loading="lazy"/>}<h2>Contacto</h2><p>Contanos qué necesitás y coordinamos el próximo paso.</p>{business.address&&<p>{business.address}</p>}{business.hours&&<p>{business.hours}</p>}<a className="map-link" href={business.google} target="_blank" rel="noreferrer">Ver ubicación y datos del taller en Google</a></div><div className="contact-panel"><label htmlFor="reason">Motivo de consulta</label><select id="reason" value={reason} onChange={e=>contact(e.target.value)}>{[...new Set(['Consulta general','Turno',...services.map(s=>s[0]),'Revisión precompra','Emergencia mecánica','Diagnóstico de una falla recurrente',reason])].map(t=><option key={t}>{t}</option>)}</select><p className="message">{message}</p><a className="btn" href={href} target="_blank" rel="noreferrer">{business.whatsapp?'Enviar por WhatsApp':'Contactar desde Google'}</a>{!business.whatsapp&&<button className="copy" onClick={async()=>{try{await navigator.clipboard.writeText(message);setCopied(true)}catch{setCopied(false)}}}>{copied?'Mensaje copiado':'Copiar mensaje de consulta'}</button>}</div></div></section>
      </main><footer><div className="wrap footer"><Brand/><span>© {new Date().getFullYear()} Mecánica Mansilla</span><a href={business.google} target="_blank" rel="noreferrer">Google Maps</a></div></footer><a className="floating" href="#contacto" onClick={()=>contact('Consulta general')} aria-label="Consultar al taller">Consultar</a>
    </>
  )
}
export default App
