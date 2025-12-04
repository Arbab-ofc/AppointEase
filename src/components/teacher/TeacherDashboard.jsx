import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { PAGE_VARIANTS } from '../../utils/constants'
import { useAuth } from '../../hooks/useAuth'
import { listAppointmentsByUser } from '../../services/appointmentService'
import { listMessagesForUser } from '../../services/messageService'

const TeacherDashboard = () => {
  const { currentUser } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      if (!currentUser) return
      setLoading(true)
      try {
        const [apptData, msgData] = await Promise.all([
          listAppointmentsByUser(currentUser.uid, 'teacher'),
          listMessagesForUser(currentUser.uid),
        ])
        setAppointments(apptData || [])
        setMessages(msgData || [])
      } catch (error) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [currentUser])

  const stats = useMemo(() => {
    const now = new Date()
    const start = new Date(now)
    start.setHours(0, 0, 0, 0)
    const end = new Date(start)
    end.setDate(start.getDate() + 1)

    const todays = appointments.filter((a) => {
      if (!a.date) return false
      const d = a.date?.toDate ? a.date.toDate() : new Date(a.date)
      return d >= start && d < end
    }).length

    const pending = appointments.filter((a) => a.status === 'pending').length
    const unread = messages.filter((m) => !m.isRead).length

    return [
      { title: "Today's Appointments", value: todays },
      { title: 'Pending Requests', value: pending },
      { title: 'Unread Messages', value: unread },
    ]
  }, [appointments, messages])

  const upcoming = useMemo(() => {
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
      .slice(0, 3)
  }, [appointments])

  const unreadMessages = useMemo(() => messages.filter((m) => !m.isRead).slice(0, 3), [messages])

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-4">
      <h2 className="text-xl font-semibold">Welcome back</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((card) => (
          <motion.div
            key={card.title}
            whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
            className="card-surface p-4"
          >
            <p className="text-sm text-[var(--color-text-secondary)]">{card.title}</p>
            <p className="text-2xl font-bold">{loading ? '—' : card.value}</p>
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          whileHover={{ scale: 1.01, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
          className="card-surface p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold">Upcoming</p>
            <span className="text-xs text-[var(--color-text-secondary)]">Next 3</span>
          </div>
          {loading && <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p>}
          {!loading && upcoming.length === 0 && (
            <p className="text-sm text-[var(--color-text-secondary)]">No upcoming appointments.</p>
          )}
          {!loading &&
            upcoming.map((appt) => (
              <div key={appt.id} className="border border-white/10 rounded-lg px-3 py-2">
                <p className="font-semibold">{appt.studentName || 'Student'}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">{appt.purpose || appt.timeSlot}</p>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {appt.date?.toDate ? appt.date.toDate().toLocaleString() : ''}
                </p>
              </div>
            ))}
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.01, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
          className="card-surface p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold">Unread Messages</p>
            <span className="text-xs text-[var(--color-text-secondary)]">Latest</span>
          </div>
          {loading && <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p>}
          {!loading && unreadMessages.length === 0 && (
            <p className="text-sm text-[var(--color-text-secondary)]">No unread messages.</p>
          )}
          {!loading &&
            unreadMessages.map((msg) => (
              <div key={msg.id} className="border border-white/10 rounded-lg px-3 py-2">
                <p className="font-semibold">{msg.subject}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">From {msg.senderName}</p>
              </div>
            ))}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default TeacherDashboard
