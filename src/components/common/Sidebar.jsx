import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SIDEBAR_MOTION } from '../../utils/constants'
import { useAuth } from '../../hooks/useAuth'

const Sidebar = ({ items = [], collapsed = false, onLogout }) => {
  const { currentUser } = useAuth()

  return (
    <motion.aside
      {...SIDEBAR_MOTION}
      className={`h-full glass p-4 flex flex-col ${collapsed ? 'w-18' : 'w-64'}`}
    >
      <div className="mb-6">
        <p className="text-xs uppercase tracking-wide text-[var(--color-text-secondary)]">Signed in</p>
        <p className="text-sm font-semibold text-[var(--color-text)]">
          {currentUser?.displayName || 'User'}
        </p>
        <p className="text-xs text-[var(--color-text-secondary)]">{currentUser?.email}</p>
      </div>
      <nav className="flex-1 flex flex-col gap-2">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-[var(--color-accent)]/10 ${
                isActive ? 'bg-[var(--color-accent)]/15 text-[var(--color-highlight)]' : ''
              }`
            }
          >
            {item.icon}
            {!collapsed && <span className="text-sm">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={onLogout}
        className="mt-4 w-full rounded-lg px-3 py-2 text-left text-sm bg-[var(--color-highlight)] text-white"
      >
        Logout
      </button>
    </motion.aside>
  )
}

export default Sidebar
