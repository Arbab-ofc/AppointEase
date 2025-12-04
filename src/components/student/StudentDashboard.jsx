import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { PAGE_VARIANTS } from '../../utils/constants'
import { useAuth } from '../../hooks/useAuth'
import { listAppointmentsByUser } from '../../services/appointmentService'
import { listMessagesForUser } from '../../services/messageService'
import { formatDate, formatTime } from '../../utils/helpers'

const quickActions = [
  { label: 'Find Teachers', to: '/student/search' },
  { label: 'Book Appointment', to: '/student/search' },
  { label: 'View Appointments', to: '/student/appointments' },
  { label: 'Send Message', to: '/student/messages' },
]

const StudentDashboard = () => {
  const { currentUser } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      if (!currentUser) return
      try {
        const [apptData, msgData] = await Promise.all([
          listAppointmentsByUser(currentUser.uid, 'student'),
          listMessagesForUser(currentUser.uid),
        ])
        setAppointments(apptData || [])
        setMessages(msgData || [])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [currentUser])

  const stats = useMemo(() => {
    const now = new Date()
    const upcomingCount = appointments.filter((a) => {
      if (!a.date) return false
      const d = a.date?.toDate ? a.date.toDate() : new Date(a.date)
      return d >= now
    }).length
    const pendingCount = appointments.filter((a) => a.status === 'pending').length
    const unreadMessages = messages.filter((m) => !m.isRead).length
    return [
      { title: 'Upcoming', value: upcomingCount, hint: 'Next scheduled items' },
      { title: 'Pending Requests', value: pendingCount, hint: 'Awaiting teacher response' },
      { title: 'Unread Messages', value: unreadMessages, hint: 'In your inbox' },
      { title: 'Approval', value: currentUser?.isApproved ? 'Approved' : 'Pending', hint: 'Account status' },
    ]
  }, [appointments, messages, currentUser])

  const upcomingList = useMemo(() => {
    const now = new Date()
    return appointments
      .filter((a) => {
        if (!a.date) return false
        const d = a.date?.toDate ? a.date.toDate() : new Date(a.date)
        return d >= now
      })
      .sort((a, b) => {
        const da = a.date?.toDate ? a.date.toDate() : new Date(a.date)
        const db = b.date?.toDate ? b.date.toDate() : new Date(b.date)
        return da - db
      })
      .slice(0, 4)
  }, [appointments])

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-6">
      <div className="card-surface p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-[var(--color-text-secondary)]">Welcome</p>
          <h2 className="text-2xl font-semibold">{currentUser?.displayName || 'Student'}</h2>
          <p className="text-sm text-[var(--color-text-secondary)]">Manage bookings, track statuses, and stay updated.</p>
        </div>
        <Link
          to="/student/search"
          className="px-4 py-2 rounded-lg bg-[var(--color-highlight)] text-white text-sm text-center"
        >
          Quick Book
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((card) => (
          <motion.div
            key={card.title}
            whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
            className="card-surface p-4 space-y-1"
          >
            <p className="text-sm text-[var(--color-text-secondary)]">{card.title}</p>
            <p className="text-2xl font-bold text-[var(--color-primary)]">{card.value}</p>
            <p className="text-xs text-[var(--color-text-secondary)]">{card.hint}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <motion.div
          whileHover={{ scale: 1.01, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
          className="card-surface p-5 xl:col-span-2 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Upcoming appointments</h3>
            <Link to="/student/appointments" className="text-sm text-[var(--color-accent)]">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {loading && <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p>}
            {!loading && upcomingList.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-white/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div>
                  <p className="font-semibold">{item.teacherName || 'Teacher'}</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">{item.purpose}</p>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="px-3 py-1 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                    {formatDate(item.date)} {formatTime(item.date)}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--color-highlight)]/10 text-[var(--color-highlight)] capitalize">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
            {!loading && upcomingList.length === 0 && (
              <p className="text-sm text-[var(--color-text-secondary)]">No upcoming appointments.</p>
            )}
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.01, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
          className="card-surface p-5 space-y-4"
        >
          <h3 className="text-lg font-semibold">Quick actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                to={action.to}
                className="rounded-lg px-3 py-3 border border-white/10 hover:border-[var(--color-accent)] text-sm"
              >
                {action.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default StudentDashboard
