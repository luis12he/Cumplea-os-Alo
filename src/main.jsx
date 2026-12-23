import React, { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Heart, Music2, Pause, Play, Camera, Mail, Gift, House, Sparkles, ChevronRight } from 'lucide-react'
import './style.css'

const assetBase = import.meta.env.BASE_URL
const photos = [
  { src: `${assetBase}fotos/foto1.webp`, caption: 'Un recuerdo bonito' },
  { src: `${assetBase}fotos/foto2.webp`, caption: 'Un momento nuestro' },
  { src: `${assetBase}fotos/foto3.webp`, caption: 'Una sonrisa que guardo' },
  { src: `${assetBase}fotos/foto4.webp`, caption: 'Pequeños instantes' },
  { src: `${assetBase}fotos/foto5.webp`, caption: 'Con cariño, pequitas' },
]

const tabs = [
  { id: 'inicio', label: 'Inicio', Icon: House },
  { id: 'fotos', label: 'Fotos', Icon: Camera },
  { id: 'carta', label: 'Carta', Icon: Mail },
  { id: 'sorpresa', label: 'Sorpresa', Icon: Gift },
  { id: 'musica', label: 'Música', Icon: Music2 },
]

function FloralDecor() {
  return (
    <>
      <div className="flower flower-a">✿</div>
      <div className="flower flower-b">✽</div>
      <div className="flower flower-c">❀</div>
      <div className="flower flower-d">✿</div>
      <div className="floating-petal petal-a">♡</div>
      <div className="floating-petal petal-b">✧</div>
      <div className="floating-petal petal-c">♡</div>
    </>
  )
}

function Bouquet() {
  return <img className="bouquet-photo" src={`${assetBase}imagenes/ramo-rosas.png`} alt="Ramo de rosas rojas con flores blancas y listón de satén" />
}

function App() {
  const [activeTab, setActiveTab] = useState('inicio')
  const [playing, setPlaying] = useState(false)
  const [activePhoto, setActivePhoto] = useState(null)
  const audioRef = useRef(null)

  const toggleMusic = async () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
      return
    }
    try {
      await audioRef.current.play()
      setPlaying(true)
    } catch {
      alert('No se pudo reproducir el audio. Comprueba el archivo MP3 del proyecto.')
    }
  }

  const goTo = (tab) => {
    setActiveTab(tab)
    if (tab !== 'musica' && playing) {
      // La música puede seguir sonando al cambiar de apartado.
    }
  }

  return (
    <main className="site-shell">
      <audio ref={audioRef} src={`${assetBase}audio/cancion-especial.mp3`} loop preload="metadata" />
      <header className="topbar">
        <div className="brand-mark">A <span>♡</span></div>
        <nav className="main-nav" aria-label="Navegación principal">
          {tabs.map(({id,label,Icon}) => (
            <button key={id} className={`nav-button ${activeTab === id ? 'active' : ''}`} onClick={() => goTo(id)}>
              <Icon size={15}/><span>{label}</span>
            </button>
          ))}
        </nav>
        <button className={`nav-music ${playing ? 'is-playing' : ''}`} onClick={toggleMusic} aria-label={playing ? 'Pausar música' : 'Reproducir música'}>
          {playing ? <Pause size={17}/> : <Music2 size={17}/>}
        </button>
      </header>

      <div className="page-stage">
        <section className={`page-view ${activeTab === 'inicio' ? 'visible' : ''}`} aria-hidden={activeTab !== 'inicio'}>
          <FloralDecor/>
          <div className="home-content">
            <div className="eyebrow"><Sparkles size={13}/> UN DETALLE HECHO CON CARIÑO</div>
            <p className="small-intro">Para alguien que sigue siendo especial</p>
            <h1>Feliz cumpleaños<br/><em>Alondra</em><span className="heart-mark">♡</span></h1>
            <div className="nickname">Pequitas ♡</div>
            <p className="hero-copy">Hoy quería dedicarte este pequeño detalle, hecho con mucho cariño, para desearte un muy feliz cumpleaños.</p>
            <button className="main-cta" onClick={() => goTo('fotos')}>Ver nuestros recuerdos <ChevronRight size={16}/></button>
          </div>
          <div className="home-bottom-note">Con cariño, para ti ♡</div>
        </section>

        <section className={`page-view ${activeTab === 'fotos' ? 'visible' : ''}`} aria-hidden={activeTab !== 'fotos'}>
          <FloralDecor/>
          <div className="page-heading">
            <span className="section-kicker">NUESTROS RECUERDOS</span>
            <h2>Un poco de <em>nosotros</em> ♡</h2>
            <p>Algunos momentos que siempre llevaré en mis recuerdos...</p>
          </div>
          <div className="gallery-grid">
            {photos.map((photo,i)=>(
              <button className="gallery-photo" key={photo.src} onClick={()=>setActivePhoto(photo)}>
                <img src={photo.src} alt={photo.caption}/>
                <span>{photo.caption}</span>
              </button>
            ))}
          </div>
          <button className="next-page" onClick={()=>goTo('carta')}>Continuar <ChevronRight size={15}/></button>
        </section>

        <section className={`page-view ${activeTab === 'carta' ? 'visible' : ''}`} aria-hidden={activeTab !== 'carta'}>
          <FloralDecor/>
          <div className="letter-page-content">
            <div className="letter-icon">✉</div>
            <span className="section-kicker">UNAS PALABRAS PARA TI</span>
            <h2>Una carta para ti,<br/><em>pequitas</em> ♡</h2>
            <article className="letter-paper">
              <strong>Hola, pequitas. ♡</strong>
              <p>Hoy es un día especial y no quería dejarlo pasar sin desearte un muy feliz cumpleaños.</p>
              <p>Espero que esta nueva vuelta al sol venga llena de cosas bonitas, de sueños cumplidos y de muchos motivos para sonreír. Deseo de corazón que te vaya muy bien en todo lo que te propongas.</p>
              <p>No voy a negar que guardo recuerdos muy bonitos de nosotros y que todavía existe un cariño especial hacia ti. Hay personas que, aunque cambien las circunstancias, siguen ocupando un lugar bonito en nuestros recuerdos.</p>
              <p>Gracias por los momentos que compartimos y por todas esas pequeñas cosas que en su momento nos hicieron felices.</p>
              <p>Disfruta mucho tu día, pequitas. Nunca dejes de sonreír.</p>
              <strong className="letter-signoff">Feliz cumpleaños, Alondra. ♡</strong>
            </article>
          </div>
          <button className="next-page" onClick={()=>goTo('sorpresa')}>Ver tu sorpresa <ChevronRight size={15}/></button>
        </section>

        <section className={`page-view ${activeTab === 'sorpresa' ? 'visible' : ''}`} aria-hidden={activeTab !== 'sorpresa'}>
          <FloralDecor/>
          <div className="surprise-content">
            <div className="surprise-heading">
              <span className="section-kicker">UN DETALLITO PARA TI</span>
              <h2>Un ramo de rosas <em>para pequitas</em></h2>
            </div>
            <div className="surprise-layout">
              <div className="bouquet-wrap"><Bouquet/></div>
              <div className="rose-message-card">
                <span className="tiny-heart">♡</span>
                <p>A lo mejor no te las puedo dar en persona pero te las mando virtualmente jeje</p>
                <strong>Pronto te llegarán ♡</strong>
              </div>
            </div>
            <p className="final-quote">“Hay recuerdos que no necesitan repetirse para seguir siendo especiales”. ❤️</p>
          </div>
        </section>

        <section className={`page-view ${activeTab === 'musica' ? 'visible' : ''}`} aria-hidden={activeTab !== 'musica'}>
          <FloralDecor/>
          <div className="music-page-content">
            <div className="vinyl"><div className="vinyl-center"><Heart fill="currentColor" size={25}/></div></div>
            <span className="section-kicker">UNA CANCIÓN, UN RECUERDO</span>
            <h2>Dónde está <em>el corazón</em></h2>
            <p className="artist-name">Efecto Elegante</p>
            <p className="music-note"><p className="music-note">
  Esta canción siempre me recordará algunos momentos bonitos que compartimos. Espero que te guste, pequitas. ♡
</p></p>
            <button className="big-play" onClick={toggleMusic}>{playing ? <Pause fill="currentColor"/> : <Play fill="currentColor"/>}{playing ? 'Pausar canción' : 'Reproducir canción'}</button>
            <p className="music-status">{playing ? 'Reproduciendo nuestra canción ♡' : 'Presiona para escuchar ♡'}</p>
          </div>
        </section>
      </div>

      <footer className="site-footer">
        <span>Hecho con ♡ y un poquito de código.</span>
        <div className="footer-controls">
          <button disabled={activeTab === 'inicio'} onClick={()=>goTo(tabs[Math.max(0,tabs.findIndex(t=>t.id===activeTab)-1)].id)}>Anterior</button>
          <span>{tabs.findIndex(t=>t.id===activeTab)+1} / {tabs.length}</span>
          <button disabled={activeTab === 'musica'} onClick={()=>goTo(tabs[Math.min(tabs.length-1,tabs.findIndex(t=>t.id===activeTab)+1)].id)}>Siguiente</button>
        </div>
      </footer>

      {activePhoto && (
        <div className="photo-overlay" onClick={()=>setActivePhoto(null)}>
          <div className="photo-lightbox" onClick={e=>e.stopPropagation()}>
            <button className="lightbox-close" onClick={()=>setActivePhoto(null)}>×</button>
            <img src={activePhoto.src} alt={activePhoto.caption}/>
            <span>{activePhoto.caption}</span>
          </div>
        </div>
      )}
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
