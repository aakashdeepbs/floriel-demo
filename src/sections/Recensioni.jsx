import { FaQuoteLeft, FaStar } from 'react-icons/fa'
import './Recensioni.css'

const recensioni = [
  {
    nome: 'Catia Piora',
    data: '5 mesi fa',
    testo: 'Elena è spettacolare, molto gentile. Ha preparato i fiori per il mio matrimonio a Capriano del Colle, sono rimasta senza fiato. È stata bravissima! Ve la consiglio sia per eventi che per regali. GRAZIE mille!',
  },
  {
    nome: 'Salvatore Di Cristo',
    data: '2 settimane fa',
    testo: 'Sabato sera ho contattato tramite WhatsApp questo negozio e la signora mi ha risposto subito. Pur non conoscendomi, essendo di Torre del Greco, ha preso in carico la mia richiesta immediatamente. Servizio eccezionale!',
  },
  {
    nome: 'Laura Mereghetti',
    data: '4 mesi fa',
    testo: 'Da poco residente a Torbole Casaglia, in fase matrimonio non potevo trovare fiorista migliore. Ci ha accolto senza appuntamento alla festa della donna — qui capisci le vere persone. Ci ha ascoltato e aiutato in tutto.',
  },
  {
    nome: 'Claudia Nana',
    data: '3 mesi fa',
    testo: 'Mi sono affidata ad Elena per la corona e il bouquet della mia laurea. È stata super attenta e meticolosa per ogni dettaglio. Il risultato è stato meraviglioso!',
  },
  {
    nome: 'Sonia Costa',
    data: '5 mesi fa',
    testo: 'Ho acquistato un bouquet per la laurea di mia figlia. Ho trovato una persona gentilissima e attentissima alle esigenze. Attenta e scrupolosa nel suo lavoro. Mi sono trovata benissimo.',
  },
  {
    nome: 'Monica Corti',
    data: '4 mesi fa',
    testo: 'Brava Elena! Anche a distanza... Ordinato dei fiori al telefono per un regalo in zona a Torbole. Risultato: bouquet molto bello, fiori molto graditi. Grazie!',
  },
  {
    nome: 'Paola Zanette',
    data: '5 mesi fa',
    testo: 'Elena sempre molto carina e disponibile. Ha creato un bouquet bellissimo con corona d\'alloro per la laurea di mia figlia. Affidabile e super efficiente.',
  },
  {
    nome: 'Matteo Cavalli',
    data: '5 mesi fa',
    testo: 'Consiglio vivamente questo negozio, oltre che per lo stile molto fine e curato, per la professionalità e la gentilezza di Elena che sa sempre darti buoni consigli.',
  },
  {
    nome: 'Beppe Riela',
    data: '11 mesi fa',
    testo: 'Ho acquistato un mazzo da regalare a mia figlia per il suo 18° compleanno. La creazione ha superato la mia aspettativa, ben realizzato con fiori freschissimi. Grazie mille! Torneremo presto.',
  },
]

const Stelle = () => (
  <div className="stelle">
    {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
  </div>
)

export default function Recensioni() {
  return (
    <section id="recensioni" className="recensioni">
      <h2 className="section-title">Cosa dicono di noi</h2>
      <div className="rating-header">
        <span className="rating-score">5,0</span>
        <div className="stelle rating-stelle">
          {[...Array(5)].map((_, i) => <FaStar key={i} size={20} />)}
        </div>
        <span className="rating-label">su Google</span>
      </div>
      <div className="divider" />
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {[...recensioni, ...recensioni].map((r, i) => (
            <div key={i} className="recensione-card">
              <FaQuoteLeft className="quote-icon" size={20} />
              <p className="recensione-testo">{r.testo}</p>
              <div className="recensione-footer">
                <Stelle />
                <div className="recensione-autore">
                  <strong>{r.nome}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="google-badge">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
          alt="Google"
          height="20"
        />
        <span>Recensioni verificate su Google Maps</span>
      </div>
    </section>
  )
}
