const LEVELS = ['debug', 'info', 'warn', 'error']
const defaultLevel = import.meta.env.VITE_LOG_LEVEL || 'info'
const activeIndex = LEVELS.indexOf(defaultLevel) >= 0 ? LEVELS.indexOf(defaultLevel) : 1

const format = (level, message, meta) => {
  const ts = new Date().toISOString()
  const base = `[${ts}] [${level.toUpperCase()}] ${message}`
  return meta ? `${base} :: ${JSON.stringify(meta)}` : base
}

const shouldLog = (level) => LEVELS.indexOf(level) >= activeIndex

export const logger = {
  debug: (msg, meta) => shouldLog('debug') && console.debug(format('debug', msg, meta)),
  info: (msg, meta) => shouldLog('info') && console.info(format('info', msg, meta)),
  warn: (msg, meta) => shouldLog('warn') && console.warn(format('warn', msg, meta)),
  error: (msg, meta) => shouldLog('error') && console.error(format('error', msg, meta)),
}

export default logger
