import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { listAppointmentsByUser, updateAppointment } from '../../services/appointmentService'
import { PAGE_VARIANTS } from '../../utils/constants'
import { useAuth } from '../../hooks/useAuth'

const ManageAppointments = () => {
  const { currentUser } = useAuth()
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    const load = async () => {
      if (!currentUser) return
      try {
        const data = await listAppointmentsByUser(currentUser.uid, 'teacher')
        setAppointments(data)
      } catch (error) {
        toast.error(error.message)
      }
    }
    load()
  }, [currentUser])

  const handleStatus = async (id, status) => {
    try {
      await updateAppointment(id, { status })
      setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))
      toast.success('Status updated')
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-4">
      <h2 className="text-xl font-semibold">Manage Appointments</h2>
      <div className="space-y-3">
        {appointments.map((appt) => (
          <div key={appt.id} className="card-surface p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="font-semibold">{appt.studentName}</p>
              <p className="text-sm text-[var(--color-text-secondary)]">{appt.timeSlot}</p>
            </div>
            <div className="flex gap-2">
              {appt.status !== 'approved' && (
                <button
                  onClick={() => handleStatus(appt.id, 'approved')}
                  className="px-3 py-2 rounded-lg bg-[var(--color-accent)] text-white"
                >
                  Approve
                </button>
              )}
              {appt.status === 'approved' && (
                <button
                  onClick={() => handleStatus(appt.id, 'cancelled')}
                  className="px-3 py-2 rounded-lg border border-[var(--color-highlight)] text-[var(--color-highlight)]"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        ))}
        {appointments.length === 0 && (
          <p className="text-sm text-[var(--color-text-secondary)]">No appointments yet.</p>
        )}
      </div>
    </motion.div>
  )
}

export default ManageAppointments
