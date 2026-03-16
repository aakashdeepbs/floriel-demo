import './Galleria.css'

const foto = [
  {
    url: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&q=80',
    alt: 'Bouquet matrimonio',
  },
  {
    url: 'https://images.unsplash.com/photo-1496062031456-07b8f162a322?w=600&q=80',
    alt: 'Rose rosse',
  },
  {
    url: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=600&q=80',
    alt: 'Composizione floreale',
  },
  {
    url: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80',
    alt: 'Bouquet colorato',
  },
  {
    url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
    alt: 'Fiori di campo',
  },
  {
    url: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80',
    alt: 'Peonie',
  },
]

export default function Galleria() {
  return (
    <section id="galleria" className="galleria">
      <h2 className="section-title">Galleria</h2>
      <p className="section-subtitle">Alcune delle nostre creazioni</p>
      <div className="divider" />
      <div className="galleria-grid">
        {foto.map((f, i) => (
          <div key={i} className="galleria-item">
            <img src={f.url} alt={f.alt} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  )
}
