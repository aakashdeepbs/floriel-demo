import { GiFlowerPot, GiRose, GiFlowers, GiPlantRoots } from 'react-icons/gi'
import './Servizi.css'

const servizi = [
  {
    icon: <GiRose size={40} />,
    titolo: 'Matrimoni & Cerimonie',
    desc: 'Bouquet da sposa, allestimenti tavoli, archi floreali e decorazioni chiesa. Ogni dettaglio studiato per rendere il tuo giorno indimenticabile.',
  },
  {
    icon: <GiFlowers size={40} />,
    titolo: 'Lauree & Occasioni',
    desc: 'Bouquet colorati, composizioni festose e composizioni personalizzate per celebrare ogni traguardo con stile e calore.',
  },
  {
    icon: <GiFlowerPot size={40} />,
    titolo: 'Regali & Bouquet',
    desc: 'Composizioni su misura per ogni regalo. Anche su ordinazione telefonica o WhatsApp, con consegna a domicilio nella zona.',
  },
  {
    icon: <GiPlantRoots size={40} />,
    titolo: 'Funebri & Omaggi',
    desc: 'Corone, cuscini floreali e composizioni sobrie per accompagnare i momenti più delicati con rispetto e discrezione.',
  },
]

export default function Servizi() {
  return (
    <section id="servizi" className="servizi">
      <h2 className="section-title">I Nostri Servizi</h2>
      <p className="section-subtitle">Composizioni floreali artigianali per ogni momento della vita</p>
      <div className="divider" />
      <div className="servizi-grid">
        {servizi.map(s => (
          <div key={s.titolo} className="servizio-card">
            <div className="servizio-icon">{s.icon}</div>
            <h3>{s.titolo}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
