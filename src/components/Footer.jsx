import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-logo">🌸 Floriel</p>
      <p>P.za della Repubblica, 3 — 25030 Torbole Casaglia (BS)</p>
      <p>Tel: <a href="tel:+393289533805">328 953 3805</a></p>
      <p className="footer-copy">© {new Date().getFullYear()} Floriel — Tutti i diritti riservati</p>
    </footer>
  )
}
