import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import { checkEmailVerification, sendVerificationEmail } from '../services/authService'
import { PAGE_VARIANTS } from '../utils/constants'

const VerifyEmail = () => {
  const [checking, setChecking] = useState(false)
  const navigate = useNavigate()

  const handleResend = async () => {
    try {
      await sendVerificationEmail()
      toast.success('Verification email resent')
    } catch (error) {
      toast.error(error.message)
    }
  }

  const handleCheck = async () => {
    setChecking(true)
    try {
      const verified = await checkEmailVerification()
      if (verified) {
        toast.success('Email verified')
        navigate('/')
      } else {
        toast.info('Verification pending')
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setChecking(false)
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      handleCheck()
    }, 7000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Navbar />
      <motion.main variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="max-w-xl mx-auto px-4 sm:px-6 py-12">
        <div className="card-surface p-6 space-y-4">
          <h1 className="text-2xl font-bold">Verify your email</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            A verification message has been sent. Please confirm your email to access all features.
          </p>
          <div className="flex gap-3">
            <button onClick={handleResend} className="px-4 py-2 rounded-lg bg-[var(--color-accent)] text-white">
              Resend email
            </button>
            <button
              onClick={handleCheck}
              disabled={checking}
              className="px-4 py-2 rounded-lg border border-white/10"
            >
              {checking ? 'Checking...' : 'I verified'}
            </button>
          </div>
        </div>
      </motion.main>
      <Footer />
    </div>
  )
}

export default VerifyEmail
