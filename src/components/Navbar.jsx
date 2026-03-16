import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import './Navbar.css'

const links = [
  { label: 'Servizi', href: '#servizi' },
  { label: 'Galleria', href: '#galleria' },
  { label: 'Chi siamo', href: '#chi-siamo' },
  { label: 'Recensioni', href: '#recensioni' },
  { label: 'Contatti', href: '#contatti' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar">
      <a href="#" className="navbar-logo">
        🌸 Fiori &amp; Natura
      </a>
      <ul className={`navbar-links ${open ? 'open' : ''}`}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          </li>
        ))}
      </ul>
      <button
        className="navbar-toggle"
        onClick={() => setOpen(o => !o)}
        aria-label="Menu"
      >
        {open ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>
    </nav>
  )
}
