import Navbar from './components/Navbar.jsx'
import { Hero, TrustStrip, About, Services, Doctors, Testimonial, Appointment, Contact, Footer } from './components/Sections.jsx'

export default function App() {
  return <>
    <Navbar />
    <main>
      <Hero />
      <div className="container-shell"><TrustStrip /></div>
      <About />
      <Services />
      <Doctors />
      <Testimonial />
      <Appointment />
      <Contact />
    </main>
    <Footer />
  </>
}
