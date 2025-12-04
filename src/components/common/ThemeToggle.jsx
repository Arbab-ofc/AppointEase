import { motion } from 'framer-motion'
import { BsMoonStarsFill, BsSunFill } from 'react-icons/bs'
import { useTheme } from '../../context/ThemeContext'

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className="p-2 rounded-full glass text-[var(--color-text)] hover:shadow-lg transition"
    >
      <motion.div animate={{ rotate: theme === 'dark' ? 360 : 0 }} transition={{ duration: 0.4 }}>
        {theme === 'dark' ? <BsSunFill size={18} /> : <BsMoonStarsFill size={18} />}
      </motion.div>
    </button>
  )
}

export default ThemeToggle
