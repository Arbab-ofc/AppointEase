import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { approveStudent, listPendingStudents } from '../../services/userService'
import { PAGE_VARIANTS } from '../../utils/constants'

const ApproveStudents = () => {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const pending = await listPendingStudents()
      setStudents(pending)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleApproval = async (uid, status) => {
    try {
      await approveStudent(uid, status)
      toast.success(status ? 'Student approved' : 'Student rejected')
      load()
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-4">
      <h2 className="text-xl font-semibold">Approve Students</h2>
      <div className="space-y-3">
        {loading && <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p>}
        {students.map((student) => (
          <div key={student.uid || student.id} className="card-surface p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold">{student.displayName}</p>
              <p className="text-sm text-[var(--color-text-secondary)]">{student.email}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleApproval(student.uid, true)}
                className="px-3 py-2 rounded-lg bg-[var(--color-accent)] text-white"
              >
                Approve
              </button>
              <button
                onClick={() => handleApproval(student.uid, false)}
                className="px-3 py-2 rounded-lg border border-[var(--color-highlight)] text-[var(--color-highlight)]"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
        {!loading && students.length === 0 && (
          <p className="text-sm text-[var(--color-text-secondary)]">No pending students.</p>
        )}
      </div>
    </motion.div>
  )
}

export default ApproveStudents
