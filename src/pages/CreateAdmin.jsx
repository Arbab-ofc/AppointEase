import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import { registerWithEmail } from '../services/authService'
import { PAGE_VARIANTS, ROLES } from '../utils/constants'
import { useAuth } from '../hooks/useAuth'

const ACCESS_CODE = 'Arbab@321'

const CreateAdmin = () => {
  const { currentUser } = useAuth()
  const [form, setForm] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: '',
    accessCode: '',
    terms: false,
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.accessCode !== ACCESS_CODE) {
      toast.error('Access denied')
      return
    }
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    if (!form.terms) {
      toast.error('Please accept the terms')
      return
    }
    setLoading(true)
    try {
      await registerWithEmail(form.email, form.password, form.displayName, ROLES.ADMIN, '', {})
      toast.success('Admin account created. Please verify your email.')
      navigate('/verify-email')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Navbar />
      {currentUser && (
        <motion.main
          variants={PAGE_VARIANTS}
          initial="initial"
          animate="animate"
          exit="exit"
          className="max-w-xl mx-auto px-4 sm:px-6 py-12"
        >
          <div className="card-surface p-6 space-y-4 text-center">
            <h1 className="text-2xl font-bold">Access Restricted</h1>
            <p className="text-sm text-[var(--color-text-secondary)]">
              You are already signed in. Please sign out before creating an admin account.
            </p>
          </div>
        </motion.main>
      )}
      {!currentUser && (
      <motion.main variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="max-w-xl mx-auto px-4 sm:px-6 py-12">
        <div className="card-surface p-6 space-y-6">
          <div>
            <h1 className="text-2xl font-bold">Admin Creation</h1>
            <p className="text-sm text-[var(--color-text-secondary)]">Restricted setup. Provide access code to proceed.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Access Code</label>
              <input
                name="accessCode"
                value={form.accessCode}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Full Name</label>
              <input
                name="displayName"
                value={form.displayName}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Email</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Password</label>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Confirm Password</label>
              <input
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} />
              <span>I confirm this account is for an administrator.</span>
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[var(--color-highlight)] text-white py-2 font-semibold disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Admin'}
            </button>
          </form>
        </div>
      </motion.main>
      )}
      <Footer />
    </div>
  )
}

export default CreateAdmin
