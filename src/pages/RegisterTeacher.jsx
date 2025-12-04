import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import { registerWithEmail } from '../services/authService'
import { PAGE_VARIANTS, ROLES } from '../utils/constants'
import { FiEye, FiEyeOff } from 'react-icons/fi'

const RegisterTeacher = () => {
  const [form, setForm] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: '',
    subject: '',
    qualification: '',
    experience: '',
    terms: false,
  })
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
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
      await registerWithEmail(
        form.email,
        form.password,
        form.displayName,
        ROLES.TEACHER,
        form.department,
        {
          subject: form.subject,
          qualification: form.qualification,
          experience: form.experience,
        },
      )
      toast.success('Account created. Please verify your email.')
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
      <motion.main variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="card-surface p-6 space-y-6">
          <div>
            <h1 className="text-2xl font-bold">Teacher Registration</h1>
            <p className="text-sm text-[var(--color-text-secondary)]">Create your teaching profile and verify your email to proceed.</p>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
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
              <label className="text-sm text-[var(--color-text-secondary)]">Department</label>
              <input
                name="department"
                value={form.department}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Subject</label>
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Qualification</label>
              <input
                name="qualification"
                value={form.qualification}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Experience (years)</label>
              <input
                name="experience"
                value={form.experience}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Password</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute inset-y-0 right-2 flex items-center text-[var(--color-text-secondary)]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Confirm Password</label>
              <div className="relative">
                <input
                  name="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((p) => !p)}
                  className="absolute inset-y-0 right-2 flex items-center text-[var(--color-text-secondary)]"
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                >
                  {showConfirm ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>
            <div className="sm:col-span-2 flex items-center gap-2 text-sm">
              <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} />
              <span>I accept the terms and conditions</span>
            </div>
            <div className="sm:col-span-2 flex flex-col gap-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-[var(--color-highlight)] text-white py-2 font-semibold disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create Account'}
              </button>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Already registered? <Link to="/login" className="text-[var(--color-accent)]">Sign in</Link>
              </p>
            </div>
          </form>
        </div>
      </motion.main>
      <Footer />
    </div>
  )
}

export default RegisterTeacher
