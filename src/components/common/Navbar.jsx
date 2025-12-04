import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'
import ThemeToggle from './ThemeToggle'

const Navbar = () => {
  const { currentUser, userRole, isApproved, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const dashboardPath = useMemo(() => {
    if (!currentUser) return null
    if (userRole === 'admin') return '/admin'
    if (userRole === 'teacher') return '/teacher'
    if (userRole === 'student') return isApproved ? '/student' : '/verify-email'
    return '/'
  }, [currentUser, userRole, isApproved])

  const navItems = useMemo(() => {
    if (currentUser && dashboardPath) {
      const base = []
      if (userRole === 'admin') {
        base.push(
          { to: '/admin/users', label: 'Manage Users' },
          { to: '/admin/add-teacher', label: 'Add Teacher' },
          { to: '/admin/approve-students', label: 'Approve Students' },
        )
      }
      if (userRole === 'teacher') {
        base.push(
          { to: '/teacher/schedule', label: 'Schedule' },
          { to: '/teacher/appointments', label: 'Appointments' },
          { to: '/teacher/messages', label: 'Messages' },
        )
      }
      if (userRole === 'student') {
        base.push(
          { to: '/student/search', label: 'Search Teachers' },
          { to: '/student/appointments', label: 'My Appointments' },
          { to: '/student/messages', label: 'Messages' },
        )
      }
      return base
    }
    return []
  }, [currentUser, dashboardPath, userRole])

  return (
    <header className="sticky top-0 z-30">
      <div className="glass backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-lg border border-white/10"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
            >
              <FiMenu size={20} />
            </button>
            <Link to="/" className="flex flex-col leading-tight">
              <span className="text-lg font-bold tracking-tight text-gradient">AppointEase</span>
              <span className="text-[11px] text-[var(--color-text-secondary)]">by Arbab Arshad</span>
            </Link>
          </div>
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm transition hover:text-[var(--color-highlight)] ${
                  location.pathname === item.to ? 'text-[var(--color-highlight)]' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden lg:flex items-center gap-3">
              {currentUser && dashboardPath ? (
                <>
                  <Link
                    to="/profile"
                    className="px-3 py-2 rounded-lg border border-white/10 text-sm"
                  >
                    Profile
                  </Link>
                  <Link
                    to={dashboardPath}
                    className="px-3 py-2 rounded-lg bg-[var(--color-highlight)] text-white text-sm"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    className="px-3 py-2 rounded-lg border border-white/10 text-sm"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="px-3 py-2 rounded-lg border border-white/10 text-sm"
                  >
                    Register
                  </Link>
                  <Link
                    to="/login"
                    className="px-3 py-2 rounded-lg bg-[var(--color-accent)] text-white text-sm"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <div className="lg:hidden fixed inset-0 z-40">
            <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              className="absolute inset-y-0 left-0 w-80 max-w-[90vw] glass p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col">
                  <span className="text-lg font-bold tracking-tight text-gradient">AppointEase</span>
                  <span className="text-[11px] text-[var(--color-text-secondary)]">by Arbab Arshad</span>
                </div>
                <button onClick={() => setOpen(false)} aria-label="Close navigation">
                  <FiX size={20} />
                </button>
              </div>
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center justify-between text-[var(--color-text)] text-sm py-2 px-2 rounded-lg hover:bg-[var(--color-accent)]/10 ${
                      location.pathname === item.to ? 'bg-[var(--color-accent)]/15 text-[var(--color-highlight)]' : ''
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}
                {currentUser && dashboardPath && (
                  <Link
                    to={dashboardPath}
                    className="flex items-center justify-between text-[var(--color-text)] text-sm py-2 px-2 rounded-lg hover:bg-[var(--color-accent)]/10"
                    onClick={() => setOpen(false)}
                  >
                    <span>Dashboard</span>
                  </Link>
                )}
                {currentUser && (
                  <Link
                    to="/profile"
                    className="flex items-center justify-between text-[var(--color-text)] text-sm py-2 px-2 rounded-lg hover:bg-[var(--color-accent)]/10"
                    onClick={() => setOpen(false)}
                  >
                    <span>Profile</span>
                  </Link>
                )}
                {!currentUser && (
                  <>
                    <Link
                      to="/register"
                      className="flex items-center justify-between text-[var(--color-text)] text-sm py-2 px-2 rounded-lg hover:bg-[var(--color-accent)]/10"
                      onClick={() => setOpen(false)}
                    >
                      <span>Register</span>
                    </Link>
                    <Link
                      to="/login"
                      className="flex items-center justify-between text-[var(--color-text)] text-sm py-2 px-2 rounded-lg hover:bg-[var(--color-accent)]/10"
                      onClick={() => setOpen(false)}
                    >
                      <span>Sign In</span>
                    </Link>
                  </>
                )}
                {currentUser && (
                  <button
                    onClick={() => {
                      logout()
                      setOpen(false)
                    }}
                    className="mt-4 px-3 py-2 rounded-lg bg-[var(--color-highlight)] text-white text-sm text-left"
                  >
                    Logout
                  </button>
                )}
              </nav>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
