import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SIDEBAR_MOTION } from '../../utils/constants'

const HamburgerMenu = ({ open, onClose, items = [] }) => {
  const location = useLocation()

  useEffect(() => {
    onClose()
  }, [location.pathname, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/40" onClick={onClose} />
          <motion.div
            {...SIDEBAR_MOTION}
            className="absolute inset-y-0 left-0 w-72 glass p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="text-lg font-semibold text-gradient">Menu</span>
              <button onClick={onClose} className="text-sm text-[var(--color-text-secondary)]">
                Close
              </button>
            </div>
            <nav className="flex flex-col gap-4">
              {items.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center gap-3 text-[var(--color-text)] hover:text-[var(--color-highlight)]"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default HamburgerMenu
