import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import { motion } from 'framer-motion'
import { PAGE_VARIANTS } from '../utils/constants'

const PendingApproval = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Navbar />
      <motion.main variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="max-w-xl mx-auto px-4 sm:px-6 py-12">
        <div className="card-surface p-6 space-y-4 text-center">
          <h1 className="text-2xl font-bold">Awaiting Approval</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Your account has been created and verified. An administrator will review and approve your
            access shortly. You will receive access to your dashboard once approved.
          </p>
        </div>
      </motion.main>
      <Footer />
    </div>
  )
}

export default PendingApproval
