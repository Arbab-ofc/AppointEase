import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { getTeacherByUid, upsertTeacherProfile } from '../../services/teacherService'
import { PAGE_VARIANTS } from '../../utils/constants'
import { useAuth } from '../../hooks/useAuth'

const ScheduleAppointment = () => {
  const { currentUser } = useAuth()
  const [slot, setSlot] = useState('')
  const [slots, setSlots] = useState([])
  const [teacherProfile, setTeacherProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      if (!currentUser) return
      try {
        const teacher = await getTeacherByUid(currentUser.uid)
        if (teacher) {
          setTeacherProfile(teacher)
          setSlots(teacher.availableSlots || [])
        } else {
          setTeacherProfile({
            uid: currentUser.uid,
            name: currentUser.displayName || 'Teacher',
            email: currentUser.email,
            department: currentUser.department || '',
            subject: '',
            qualification: '',
            experience: '',
            availableSlots: [],
          })
        }
      } catch (error) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [currentUser])

  const addSlot = () => {
    if (!slot) return
    setSlots((prev) => [...prev, slot])
    setSlot('')
  }

  const removeSlot = (value) => {
    setSlots((prev) => prev.filter((s) => s !== value))
  }

  const saveSlots = async () => {
    try {
      const base = teacherProfile || {
        uid: currentUser.uid,
        name: currentUser.displayName || 'Teacher',
        email: currentUser.email,
        department: currentUser.department || '',
      }
      await upsertTeacherProfile(currentUser.uid, {
        ...base,
        availableSlots: slots,
      })
      toast.success('Availability updated')
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-4">
      <h2 className="text-xl font-semibold">Schedule Availability</h2>
      {loading ? (
        <p className="text-sm text-[var(--color-text-secondary)]">Loading profile...</p>
      ) : (
        <>
          <div className="flex gap-3">
            <input
              value={slot}
              onChange={(e) => setSlot(e.target.value)}
              placeholder="e.g., Monday 10:00 - 12:00"
              className="flex-1 rounded-lg border border-white/10 bg-transparent px-3 py-2"
            />
            <button onClick={addSlot} className="px-3 py-2 rounded-lg bg-[var(--color-accent)] text-white">
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {slots.map((s) => (
              <span
                key={s}
                className="px-3 py-1 rounded-full bg-[var(--color-accent)]/10 text-sm flex items-center gap-2"
              >
                {s}
                <button onClick={() => removeSlot(s)} className="text-[var(--color-highlight)] text-xs">
                  Remove
                </button>
              </span>
            ))}
            {!slots.length && (
              <p className="text-sm text-[var(--color-text-secondary)]">No slots yet. Add your availability.</p>
            )}
          </div>
          <button onClick={saveSlots} className="px-4 py-2 rounded-lg bg-[var(--color-highlight)] text-white">
            Save Schedule
          </button>
        </>
      )}
    </motion.div>
  )
}

export default ScheduleAppointment
