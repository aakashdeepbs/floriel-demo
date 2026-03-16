import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-tag">Torbole Casaglia &bull; Artigianale &bull; Con amore</p>
        <h1 className="hero-title">Floriel</h1>
        <p className="hero-sub">
          Composizioni floreali artigianali per ogni momento della vita.<br />
          Matrimoni, lauree, regali e consegna a domicilio.
        </p>
        <div className="hero-actions">
          <a href="#servizi" className="btn-primary">Scopri i servizi</a>
          <a href="#contatti" className="btn-secondary">Contattaci</a>
        </div>
      </div>
    </section>
  )
}
