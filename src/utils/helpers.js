export const formatDate = (timestamp) => {
  if (!timestamp) return ''
  const date = timestamp?.toDate ? timestamp.toDate() : new Date(timestamp)
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export const formatTime = (timestamp) => {
  if (!timestamp) return ''
  const date = timestamp?.toDate ? timestamp.toDate() : new Date(timestamp)
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export const getErrorMessage = (error, fallback = 'Something went wrong') => {
  if (!error) return fallback
  if (typeof error === 'string') return error
  return error.message || fallback
}

export const sleep = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms))
