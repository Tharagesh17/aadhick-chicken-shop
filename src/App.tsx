import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import Pricing from './components/Pricing'
import HowToOrder from './components/HowToOrder'
import Footer from './components/Footer'
import WhatsAppFab from './components/WhatsAppFab'

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Pricing />
      <HowToOrder />
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
