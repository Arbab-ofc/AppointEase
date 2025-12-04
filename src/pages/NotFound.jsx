import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import { PAGE_VARIANTS } from '../utils/constants'

const NotFound = () => (
  <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
    <Navbar />
    <motion.main variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="max-w-xl mx-auto px-4 sm:px-6 py-12 text-center space-y-4">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="text-sm text-[var(--color-text-secondary)]">The page you are looking for does not exist.</p>
      <Link to="/" className="px-4 py-2 rounded-lg bg-[var(--color-accent)] text-white">
        Go home
      </Link>
    </motion.main>
    <Footer />
  </div>
)

export default NotFound
