import { motion } from 'framer-motion'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { Home } from './pages/Home'

function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="min-h-screen overflow-hidden"
    >
      <Navbar />
      <main>
        <Home />
      </main>
      <Footer />
    </motion.div>
  )
}

export default App
