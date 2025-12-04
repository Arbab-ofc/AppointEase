import { motion } from 'framer-motion'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import { PAGE_VARIANTS } from '../utils/constants'

const TeacherProfileMissing = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Navbar />
      <motion.main variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="max-w-xl mx-auto px-4 sm:px-6 py-12">
        <div className="card-surface p-6 space-y-4 text-center">
          <h1 className="text-2xl font-bold">Teacher Profile Missing</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            We could not find your teacher profile record. Please contact an administrator to set up your
            profile or ensure your account was created via the teacher registration flow.
          </p>
        </div>
      </motion.main>
      <Footer />
    </div>
  )
}

export default TeacherProfileMissing
