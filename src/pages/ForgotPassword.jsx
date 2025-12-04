import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import { sendPasswordReset } from '../services/authService'
import { PAGE_VARIANTS } from '../utils/constants'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await sendPasswordReset(email)
      toast.success('Reset link sent')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Navbar />
      <motion.main variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="max-w-lg mx-auto px-4 sm:px-6 py-12">
        <div className="card-surface p-6 space-y-4">
          <h1 className="text-2xl font-bold">Reset password</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[var(--color-highlight)] text-white py-2 font-semibold disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send reset link'}
            </button>
          </form>
          <Link to="/login" className="text-sm text-[var(--color-accent)]">
            Back to login
          </Link>
        </div>
      </motion.main>
      <Footer />
    </div>
  )
}

export default ForgotPassword
