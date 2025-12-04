import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { createAppointment } from '../../services/appointmentService'
import { PAGE_VARIANTS } from '../../utils/constants'
import { useAuth } from '../../hooks/useAuth'

const BookAppointment = () => {
  const { teacherId } = useParams()
  const { currentUser } = useAuth()
  const [form, setForm] = useState({ date: '', timeSlot: '', purpose: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await createAppointment({
        studentId: currentUser?.uid,
        studentName: currentUser?.displayName,
        studentEmail: currentUser?.email,
        teacherId,
        teacherName: 'Selected Teacher',
        teacherEmail: '',
        date: new Date(form.date),
        timeSlot: form.timeSlot,
        purpose: form.purpose,
        message: form.message,
      })
      toast.success('Appointment requested')
      setForm({ date: '', timeSlot: '', purpose: '', message: '' })
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-4">
      <h2 className="text-xl font-semibold">Book Appointment</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
          required
        />
        <input
          name="timeSlot"
          value={form.timeSlot}
          onChange={handleChange}
          placeholder="Time slot"
          className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
          required
        />
        <textarea
          name="purpose"
          value={form.purpose}
          onChange={handleChange}
          placeholder="Purpose"
          className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
          required
        />
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Additional details"
          className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-[var(--color-highlight)] text-white disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Submit Request'}
        </button>
      </form>
    </motion.div>
  )
}

export default BookAppointment
