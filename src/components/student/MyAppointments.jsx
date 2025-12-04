import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { listAppointmentsByUser } from '../../services/appointmentService'
import { PAGE_VARIANTS } from '../../utils/constants'
import { useAuth } from '../../hooks/useAuth'
import { formatDate, formatTime } from '../../utils/helpers'

const MyAppointments = () => {
  const { currentUser } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      if (!currentUser) return
      setLoading(true)
      try {
        const data = await listAppointmentsByUser(currentUser.uid, 'student')
        setAppointments(data)
        setError(null)
      } catch (error) {
        setError(error)
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [currentUser])

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-4">
      <h2 className="text-xl font-semibold">My Appointments</h2>
      <div className="space-y-3">
        {loading && <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p>}
        {error && <p className="text-sm text-[var(--color-text-secondary)]">Unable to load appointments.</p>}
        {!loading &&
          !error &&
          appointments.map((appt) => (
            <div key={appt.id || appt.timeSlot} className="card-surface p-4 space-y-1">
              <p className="font-semibold">{appt.teacherName || 'Teacher'}</p>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {formatDate(appt.date)} {formatTime(appt.date)} {appt.timeSlot ? `(${appt.timeSlot})` : ''}
              </p>
              <p className="text-sm capitalize">Status: {appt.status || 'pending'}</p>
              {appt.purpose && <p className="text-sm text-[var(--color-text-secondary)]">{appt.purpose}</p>}
            </div>
          ))}
        {!loading && !error && appointments.length === 0 && (
          <p className="text-sm text-[var(--color-text-secondary)]">No appointments yet.</p>
        )}
      </div>
    </motion.div>
  )
}

export default MyAppointments
