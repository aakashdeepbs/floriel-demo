import './ChiSiamo.css'

export default function ChiSiamo() {
  return (
    <section id="chi-siamo" className="chi-siamo">
      <div className="chi-siamo-inner">
        <div className="chi-siamo-img">
          <img
            src="https://images.unsplash.com/photo-1459156212016-c812468e2115?w=700&q=80"
            alt="Floriel - fiorista"
          />
        </div>
        <div className="chi-siamo-testo">
          <p className="chi-tag">Chi siamo</p>
          <h2>Elena e la sua passione per i fiori</h2>
          <div className="divider" style={{ margin: '16px 0 24px' }} />
          <p>
            Floriel nasce dalla passione di Elena per la natura e la bellezza dei fiori.
            Nel cuore di Torbole Casaglia, ogni composizione viene creata con cura artigianale,
            scegliendo fiori freschi e di qualità per rendere speciale ogni momento.
          </p>
          <p>
            Matrimoni, lauree, regali, omaggi funebri — Elena segue ogni cliente
            con attenzione e dedizione, anche su ordinazione telefonica e WhatsApp,
            con consegna a domicilio nella zona.
          </p>
          <div className="chi-badge">
            <span>⭐ 5,0 — 10 recensioni Google</span>
            <span>♀ Attività a conduzione femminile</span>
          </div>
        </div>
      </div>
    </section>
  )
}
