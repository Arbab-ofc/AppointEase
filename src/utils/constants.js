export const ROLES = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
}

export const APPOINTMENT_STATUS = ['pending', 'approved', 'cancelled', 'completed']

export const COLLECTIONS = {
  USERS: 'users',
  TEACHERS: 'teachers',
  APPOINTMENTS: 'appointments',
  MESSAGES: 'messages',
}

export const PAGE_VARIANTS = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

export const CARD_HOVER = { whileHover: { scale: 1.02, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' } }

export const SIDEBAR_MOTION = {
  initial: { x: -300 },
  animate: { x: 0 },
  exit: { x: -300 },
}
