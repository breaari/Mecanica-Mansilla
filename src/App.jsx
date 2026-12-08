import { useState, useRef } from 'react'
import './App.css'
import PrivacyPreferences from './PrivacyPreferences.jsx'

const phone = '+5492235311106'
const google = 'https://share.google/KBDayJJEQJf9WlLSf'
const assets = import.meta.glob('./assets/**/*.{png,webp,jpg,jpeg,svg,PNG,JPG,JPEG,WEBP}', { eager: true, query: '?url', import: 'default' })
const logo = Object.entries(assets).find(([path]) => /logo|mansilla/i.test(path))?.[1] || import.meta.env.BASE_URL + 'logo.png'
const local = name => import.meta.env.BASE_URL + 'stitch/' + name
const remote = {
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrAWgV5eHT1lVFnkdjUjtXDylbDdOWoC2mui5FVcF_pWy2XMUNSMBPSIq4gW9hjP6A4bN6RNijrg-VM4AChP4gLO_W0OqPqukSAGrugwLxoAnhCONszynGckVts75Obds39LS-vLk-1_NZsl2y4gKQCnDu8rwa7qiMth-32M8icbJEHL7ctT6mymeTL4UVdcPXtl05hiRzJuOf0je4gfaz7cN0QUP00n22ol0vn7pOSSO9iBOipiRjZFtcZ0',
  service: 'https://lh3.googleusercontent.com/aida/ALJJyrBj8nWsQs-X90AHJhHFC3x6RhHDuNFnPRVMKJSGoO0I3oKoWaIntAfpAogLY_uAnA6wrZqD6C03wqen8YzqmXBUPXlkBvq389KmUyCLgVGWRlBFY4xMPrUThqkkLpgj3DTnAfRHFSw69SHiDHPwGGnhjeAwm7VNYNpOPv0mcCgpuwQpGKV623xeCChue30GKt4V40CwhTLGm-INemi18kGOtE8njF_cdyyJagBzHSnznT27LAqWXLHqFww',
  shop: 'https://lh3.googleusercontent.com/aida/ALJJyrDy3Dk6a22KZCrcnsXBnEBLhbB1_GF60jp3kPRbjlOnZwXkynOwl-Ah5UJeOwXMpDrbVCK2jMMVAg_grtV5iBMvIaEB1-6y4Bs8s_pLy01bVW4uO4Gpk6GtEUq6f08M0RgHPeZ4a5MTaZb0B25-RjqFgDQVKGH4gPKZYdFtUqiWo9ydkK0Y7abAKGErj7ijH_SH30KxJ2HFvVjOxDKTx-iwHhF1lfz5F3xDeFsEevOkgXx81-mVYfncAYdc',
}
const pillars = [
 ['Diagnóstico antes de desarmar','Buscamos la raíz del problema mediante escáner y pruebas puntuales antes de definir qué intervención necesita tu vehículo.'],
 ['Fallas difíciles de resolver','Analizamos síntomas recurrentes o electrónicos complejos que ya pasaron por otros talleres sin una solución definitiva.'],
 ['Comunicación clara','Te explicamos qué encontramos, qué opciones tenés y por qué conviene intervenir cada componente, sin vueltas ni sorpresas.'],
 ['Trato directo','Hablás directamente con el taller por WhatsApp o teléfono para evaluar tu caso y coordinar la recepción de tu auto o camioneta.'],
]
const services = [
 ['Distribución','Cambio preventivo de correas de distribución, cadenas y tensores respetando puesta a punto y pares de apriete para evitar roturas graves en el motor.','distribución','Consultar por distribución','distribucion'],
 ['Embrague','Diagnóstico de patinamiento, trepidación o pedal duro y reemplazo del conjunto completo para recuperar un acople preciso.','embrague','Consultar por embrague','embrague'],
 ['Frenos','Revisión y reparación de frenos, pastillas, discos y circuito hidráulico. También realizamos trabajos de tren delantero.','frenos','Consultar por frenos','frenos'],
 ['Motor','Atención de fallas de funcionamiento, consumo anormal de aceite, ruidos internos, pérdida de potencia y reparaciones mayores.','motor','Consultar por motor','motor'],
 ['Diagnóstico de fallas','Investigación mecánica y electrónica para problemas complejos o recurrentes.','un diagnóstico de falla','Consultar por falla','diagnostico'],
 ['Mantenimiento preventivo','Service, cambio de aceite y control general para conservar tu vehículo confiable.','mantenimiento preventivo','Consultar por service','mantenimiento'],
 ['Revisión precompra','Revisión mecánica y electrónica de autos usados antes de comprar, para conocer su estado y detectar posibles fallas.','la revisión de un auto antes de comprarlo','Consultar por revisión','revision-compra'],
]
const reviews = [
 ['Lautaro Anigstein','Excelente servicio. Me la pase renegando con el clio sin que nadie pudiera encontrar el fallo. Ya me lo soluciono y no me mato con el precio. Super recomendable'],
 ['David Garcia Nasif','Compré un auto para mi hija , y tenía hacia un ruido raro . Fui a 2 mecánicos de la zona, hasta que le pregunté a un amigo si conocía a alguien que me diera bola y me lo revisara . No solo me lo solucionaron sino que no me mataron. Híper recomendable'],
 ['Juan Pablo Sdrigotti','Una atención excelente. Muy buen servicio, transparencia, calidad y precios accesibles. Recomendable 100%!!!!!'],
 ['Valentino Priede','Le lleve mi v6 un lujo el pibe este'],
 ['Jeremias Gutierrez (Corvo)','Muy buena atención y servicio.'],
 ['Yaco Carbajal','Gran servicio!'],
]
function Icon({name}) {return <span className="material-symbols-outlined" aria-hidden="true">{name}</span>}
function Photo({src,fallback,lastFallback,alt,...props}) {return <img src={src} alt={alt} {...props} onError={e=>{const img=e.currentTarget;const current=img.getAttribute('src');if(fallback&&current!==fallback&&current!==lastFallback)img.src=fallback;else if(lastFallback&&current!==lastFallback)img.src=lastFallback}}/>}
function WhatsApp({children,context,message='Quisiera consultar por mi vehículo.',className=''}){return <a className={className} href={'https://wa.me/5492235311106?text='+encodeURIComponent('Hola, Mecánica Mansilla. '+message)} target="_blank" rel="noreferrer" data-track-channel="whatsapp" data-track-context={context}>{children}</a>}
function Call({children,context,className=''}){return <a className={className} href={'tel:'+phone} aria-label="Llamar a Mecánica Mansilla" data-track-channel="phone" data-track-context={context}><Icon name="call"/>{children}</a>}
function Service({item}){const [title,desc,subject,label,key]=item;return <article className="service"><div><h3>{title}</h3><p>{desc}</p></div><WhatsApp context={'service-'+key} message={'Quisiera consultar por '+subject+'.'}>{label}</WhatsApp></article>}
function ReviewCarousel() {
  const [active, setActive] = useState(1)
  const [position, setPosition] = useState(reviews.length + 1)
  const [animate, setAnimate] = useState(true)
  const moving = useRef(false)
  const count = reviews.length
  const repeated = [...reviews, ...reviews, ...reviews]
  function go(index) {
    if (moving.current || index === active) return
    let distance = index - active
    if (distance > count / 2) distance -= count
    if (distance < -count / 2) distance += count
    move(distance)
  }
  function move(distance) {
    if (moving.current) return
    const next = (active + distance + count) % count
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAnimate(false)
      setPosition(count + next)
      setActive(next)
      return
    }
    moving.current = true
    setAnimate(true)
    setPosition(p => p + distance)
    setActive(next)
  }
  function settle(event) {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return
    setAnimate(false)
    setPosition(count + active)
    moving.current = false
  }
  return (
    <div className="review-carousel" role="region" aria-label="Reseñas de clientes en Google">
      <div className="review-stage">
        <button className="review-arrow prev" type="button" aria-label="Reseña anterior" onClick={() => move(-1)}><Icon name="chevron_left"/></button>
        <div className="review-window" id="review-grid">
          <div className={'review-rail' + (animate ? ' is-animated' : '')} style={{'--review-position': position}} onTransitionEnd={settle}>
            {repeated.map(([name, quote], index) => (
              <article key={index} className="review-card" aria-hidden={Math.abs(index - position) > 1}>
                <p>“{quote}”</p>
                <div><strong>{name}</strong><small>Google</small></div>
              </article>
            ))}
          </div>
        </div>
        <button className="review-arrow next" type="button" aria-label="Reseña siguiente" onClick={() => move(1)}><Icon name="chevron_right"/></button>
      </div>
      <div className="review-pagination" role="group" aria-label="Cambiar reseña central">
        {reviews.map(([name], index) => (
          <button key={name} type="button" className="review-dot" aria-label={'Centrar reseña de ' + name} aria-pressed={active === index} aria-controls="review-grid" onClick={() => go(index)}><span /></button>
        ))}
      </div>
      <span className="review-status" aria-live="polite">Reseña seleccionada: {reviews[active][0]}</span>
    </div>
  )
}
export default function App(){return <>
<header className="header"><div className="nav glass"><a href="#inicio" aria-label="Mecánica Mansilla, inicio"><Photo src={local('logo.png')} fallback={logo} alt="Mecánica Mansilla"/></a><nav aria-label="Navegación principal">{[['Criterio','criterio'],['Servicios','servicios'],['Emergencias','emergencias'],['Visitanos','visitanos']].map(([label,id])=><a key={id} href={'#'+id}>{label}</a>)}</nav><Call context="header" className="btn primary">Contacto</Call></div></header>
<main id="inicio">
<section className="hero"><Photo className="hero-image" src={import.meta.env.BASE_URL+'fotos/IMG_3122-hero.webp'} fallback={import.meta.env.BASE_URL+'fotos/IMG_3122.jpeg'} lastFallback={remote.hero} alt="Reparación de motor con torquímetro en el taller Mecánica Mansilla, Mar del Plata" fetchPriority="high" decoding="async"/><div className="hero-shade" aria-hidden="true"/><div className="hero-copy"><h1>Mecánica<br/><em>con criterio.</em></h1><p className="hero-description"><span className="hero-description-desktop">Taller de mecánica integral en Mar del Plata. Diagnóstico, mantenimiento y reparación de autos y camionetas nafta y diésel.</span><span className="hero-description-mobile">Taller mecánico en Mar del Plata. Diagnóstico, mantenimiento y reparación de autos y camionetas.</span></p><div className="actions"><WhatsApp context="hero" className="btn primary">Consultar por mi vehículo</WhatsApp><Call context="hero" className="btn glass">Llamanos</Call></div><div className="trust glass"><span>Atención directa</span><span>Diagnóstico con escáner</span><span>Autos y camionetas</span></div></div></section>
<section id="criterio" className="wrap section"><div className="criterion-layout"><div><h2><em>Encontrar la causa</em><br/>hace la diferencia.</h2><p>Investigamos el origen de cada falla antes de cambiar piezas sin certeza. Trabajamos con criterio técnico para resolver desde mantenimientos críticos hasta problemas que otros talleres no pudieron identificar.</p></div><Photo className="photo" src={local('diagnostico.png')} fallback={import.meta.env.BASE_URL+'fotos/IMG_3136.jpeg'} alt="Diagnóstico electrónico con escáner dentro de camioneta Volkswagen Amarok" loading="lazy"/></div><div className="matrix">{pillars.map(([title,desc])=><article key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
<section id="servicios" className="wrap section"><h2 className="medium">Servicios principales</h2><div className="services-layout"><aside><p>Priorizamos los trabajos que protegen la integridad mecánica de tu vehículo. Elegí el servicio y consultanos directo por WhatsApp.</p><Photo className="photo" src={remote.service} fallback={import.meta.env.BASE_URL+'fotos/IMG_3120.jpeg'} alt="Control de torque sobre árbol de levas en Mecánica Mansilla" loading="lazy"/></aside><div className="matrix priority">{services.slice(0,4).map(item=><Service item={item} key={item[0]}/>)}</div></div><div className="secondary">{services.slice(4).map(item=><Service item={item} key={item[0]}/>)}</div></section>
<section id="emergencias" className="emergency"><div className="wrap section emergency-layout"><div><h2>Emergencias<br/><em>mecánicas.</em></h2><p>¿Tuviste un imprevisto con tu vehículo? Atendemos urgencias y auxilios mecánicos a domicilio en Mar del Plata, incluso fuera del horario habitual. La atención está sujeta a disponibilidad y la posibilidad de resolver la falla depende del diagnóstico.</p></div><div className="emergency-panel"><small>Línea directa de emergencia</small><strong>223 531 1106</strong><Call context="emergencias" className="btn dark">Llamanos ahora</Call><WhatsApp context="emergencias" message="Tengo una emergencia mecánica y necesito consultar disponibilidad." className="btn bordered">Consultar disponibilidad por WhatsApp</WhatsApp></div></div></section>
<section id="opiniones" className="reviews section"><div className="wrap"><div className="section-head"><h2 className="small">Lo que dicen nuestros clientes</h2><a className="btn glass" href={google} target="_blank" rel="noreferrer">Ver las reseñas en Google</a></div><ReviewCarousel/></div></section>
<section id="visitanos" className="wrap section visit-layout"><div><h2 className="medium">Visitanos</h2><ul className="contact-list"><li><Icon name="location_on"/><div><strong>Mariano Acosta 2561, Mar del Plata</strong><br/><a href={google} target="_blank" rel="noreferrer">Cómo llegar en Google Maps</a></div></li><li><Icon name="schedule"/>Abierto las 24 hs, todos los días</li><li><Icon name="call"/><strong>223 531 1106</strong></li></ul><div className="actions"><WhatsApp context="visitanos" className="btn primary">Escribinos por WhatsApp</WhatsApp><Call context="visitanos" className="btn glass">Llamanos</Call></div></div><div className="visit-media"><iframe title="Ubicación de Mecánica Mansilla en Mariano Acosta 2561, Mar del Plata" src="https://maps.google.com/maps?q=Mariano+Acosta+2561,+Mar+del+Plata,+Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><Photo src={remote.shop} fallback={import.meta.env.BASE_URL+'fotos/IMG_3123.jpeg'} alt="Frente de Mecánica Mansilla en Mariano Acosta 2561, Mar del Plata" loading="lazy"/></div></section>
</main><footer><div className="wrap"><div className="footer-info"><div><small>Taller</small><p>Mariano Acosta 2561, Mar del Plata</p><p>Abierto las 24 hs, todos los días</p></div><div><small>Contacto directo</small><a href={'tel:'+phone}>223 531 1106</a><a href={google} target="_blank" rel="noreferrer">Ver ubicación en Google Maps</a></div><div><p>© 2026 Mecánica Mansilla</p><p>Desarrollado por <a href="https://wa.me/5491136002250" target="_blank" rel="noreferrer">Ariana Brea</a></p></div></div><PrivacyPreferences/><Photo className="footer-logo" src={local('logo.png')} fallback={logo} alt="Mecánica Mansilla"/></div></footer>
</>}
