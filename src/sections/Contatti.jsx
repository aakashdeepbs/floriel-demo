import { useState } from 'react'
import { FiMapPin, FiPhone, FiClock, FiSend } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import './Contatti.css'

const EMAIL = 'aakashdeepbs@gmail.com'

const orari = [
  { giorno: 'Lunedì',    ora: 'Chiuso' },
  { giorno: 'Martedì',   ora: '09:00 – 12:00  /  15:30 – 19:00' },
  { giorno: 'Mercoledì', ora: '09:00 – 12:00  /  15:30 – 19:00' },
  { giorno: 'Giovedì',   ora: '09:00 – 12:00  /  15:30 – 19:00' },
  { giorno: 'Venerdì',   ora: '09:00 – 12:30  /  14:00 – 19:30' },
  { giorno: 'Sabato',    ora: '08:00 – 19:30' },
  { giorno: 'Domenica',  ora: '09:00 – 12:00' },
]

export default function Contatti() {
  const tel = '3289533805'
  const waLink = `https://wa.me/39${tel}?text=Ciao%20Elena!%20Vorrei%20ordinare%20dei%20fiori.`

  const [form, setForm] = useState({ nome: '', email: '', messaggio: '' })

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    const subject = encodeURIComponent(`Messaggio da ${form.nome} — Floriel`)
    const body = encodeURIComponent(
      `Nome: ${form.nome}\nEmail: ${form.email}\n\n${form.messaggio}`
    )
    const a = document.createElement('a')
    a.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    a.click()
  }

  return (
    <section id="contatti" className="contatti">
      <h2 className="section-title">Contattaci</h2>
      <p className="section-subtitle">Vieni a trovarci o scrivici direttamente</p>
      <div className="divider" />

      <div className="contatti-inner">
        <div className="contatti-info">
          <div className="info-row">
            <FiMapPin size={20} className="info-icon" />
            <div>
              <strong>Indirizzo</strong>
              <p>P.za della Repubblica, 3<br />25030 Torbole Casaglia (BS)</p>
            </div>
          </div>

          <div className="info-row">
            <FiPhone size={20} className="info-icon" />
            <div>
              <strong>Telefono</strong>
              <p><a href="tel:+393289533805">328 953 3805</a></p>
            </div>
          </div>

          <div className="info-row">
            <FiClock size={20} className="info-icon" />
            <div>
              <strong>Orari</strong>
              <table className="orari-table">
                <tbody>
                  {orari.map(o => (
                    <tr key={o.giorno} className={o.ora === 'Chiuso' ? 'chiuso' : ''}>
                      <td>{o.giorno}</td>
                      <td>{o.ora}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <FaWhatsapp size={22} />
            Scrivici su WhatsApp
          </a>
        </div>

        <div className="contatti-destra">
          <div className="contatti-map">
            <iframe
              title="Floriel su Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2790.0!2d10.12!3d45.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPiazza+della+Repubblica+3+Torbole+Casaglia!5e0!3m2!1sit!2sit!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <form className="contatti-form" onSubmit={handleSubmit}>
            <h3>Invia un messaggio</h3>
            <div className="form-row">
              <input
                type="text"
                name="nome"
                placeholder="Il tuo nome"
                required
                value={form.nome}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="La tua email"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <textarea
              name="messaggio"
              placeholder="Scrivi il tuo messaggio... (es. vorrei ordinare un bouquet per una laurea)"
              required
              rows={4}
              value={form.messaggio}
              onChange={handleChange}
            />
            <button type="submit">
              <FiSend size={16} />
              Invia messaggio
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
