import { motion } from 'framer-motion'

const Loader = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)]">
      <div className="flex flex-col items-center gap-4">
        <motion.div
          className="w-12 h-12 rounded-full border-4 border-[var(--color-accent)] border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        />
        <p className="text-sm tracking-wide text-[var(--color-text-secondary)]">Loading experience...</p>
      </div>
    </div>
  )
}

export default Loader
