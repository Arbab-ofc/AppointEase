import { motion } from 'framer-motion'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { Link } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import { PAGE_VARIANTS } from '../utils/constants'
import { useAuth } from '../hooks/useAuth'

const Home = () => {
  const { currentUser, userRole, isApproved } = useAuth()
  const ctaPath = currentUser
    ? userRole === 'admin'
      ? '/admin'
      : userRole === 'teacher'
        ? '/teacher'
        : isApproved
          ? '/student'
          : '/verify-email'
    : '/register'

  const features = [
    { title: 'Unified Scheduling', description: 'Coordinate appointments with clarity through role-based dashboards.' },
    { title: 'Real-time Updates', description: 'Stay informed with live status changes, messages, and approvals.' },
    { title: 'Secure Access', description: 'Protected routes with verification and approval controls.' },
  ]

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Navbar />
      <motion.main variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        <section className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <p className="px-3 py-1 inline-flex rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-sm">
              Modern Student-Teacher Collaboration
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-gradient">AppointEase</h1>
            <p className="text-lg text-[var(--color-text-secondary)]">
              A professional platform for students, teachers, and administrators to orchestrate meetings, manage approvals, and communicate seamlessly.
            </p>
            <div className="flex gap-3">
              <Link
                to={ctaPath}
                className="px-5 py-3 rounded-lg bg-[var(--color-highlight)] text-white text-sm font-semibold"
              >
                Get Started
              </Link>
              <a
                href="#features"
                className="px-5 py-3 rounded-lg border border-[var(--color-accent)] text-[var(--color-accent)] text-sm font-semibold"
              >
                Explore Features
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-[var(--color-highlight)]/20 to-[var(--color-accent)]/10 blur-3xl" />
            <LazyLoadImage
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
              alt="Collaboration"
              effect="blur"
              className="relative rounded-2xl w-full h-full object-cover border border-white/10 shadow-2xl"
            />
          </div>
        </section>

        <section id="features" className="space-y-6">
          <h2 className="text-2xl font-semibold">Features that deliver</h2>
          <div className="grid-responsive">
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                className="card-surface p-5"
              >
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)]">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="card-surface p-6 space-y-4">
          <h2 className="text-xl font-semibold">How it works</h2>
          <ol className="space-y-3 text-sm text-[var(--color-text-secondary)]">
            <li>Students register, verify their email, and await admin approval.</li>
            <li>Teachers define availability; students book appointments.</li>
            <li>Admins monitor approvals and manage faculty records.</li>
          </ol>
        </section>
      </motion.main>
    </div>
  )
}

export default Home
