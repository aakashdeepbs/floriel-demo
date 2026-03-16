import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Servizi from './sections/Servizi'
import Galleria from './sections/Galleria'
import ChiSiamo from './sections/ChiSiamo'
import Recensioni from './sections/Recensioni'
import Contatti from './sections/Contatti'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Servizi />
      <Galleria />
      <ChiSiamo />
      <Recensioni />
      <Contatti />
      <Footer />
    </>
  )
}

export default App
