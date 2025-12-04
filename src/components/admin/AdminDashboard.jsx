import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { collection, getDocs } from 'firebase/firestore'
import { toast } from 'react-toastify'
import { PAGE_VARIANTS } from '../../utils/constants'
import { listPendingStudents, listUsersByRole } from '../../services/userService'
import { listTeachers } from '../../services/teacherService'
import { db } from '../../config/firebase'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    teachers: 0,
    students: 0,
    pending: 0,
    todaysAppointments: 0,
  })
  const [loading, setLoading] = useState(true)
  const [pendingList, setPendingList] = useState([])
  const [recentTeachers, setRecentTeachers] = useState([])

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const [teachers, students, pending, appointmentsSnap] = await Promise.all([
          listTeachers(),
          listUsersByRole('student'),
          listPendingStudents(),
          getDocs(collection(db, 'appointments')),
        ])
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const tomorrow = new Date(today)
        tomorrow.setDate(today.getDate() + 1)

        const todaysAppointments = appointmentsSnap.docs.filter((doc) => {
          const data = doc.data()
          if (!data.date) return false
          const d = data.date?.toDate ? data.date.toDate() : new Date(data.date)
          return d >= today && d < tomorrow
        }).length

        setPendingList(pending)
        setRecentTeachers(teachers.slice(0, 5))
        setStats({
          teachers: teachers.length,
          students: students.length,
          pending: pending.length,
          todaysAppointments,
        })
      } catch (error) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const tiles = [
    { label: 'Total Teachers', value: stats.teachers },
    { label: 'Total Students', value: stats.students },
    { label: 'Pending Approvals', value: stats.pending },
    { label: "Today's Appointments", value: stats.todaysAppointments },
  ]

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {tiles.map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
            className="card-surface p-4"
          >
            <p className="text-xs uppercase text-[var(--color-text-secondary)]">{stat.label}</p>
            <p className="text-2xl font-bold mt-2 text-[var(--color-primary)]">
              {loading ? '—' : stat.value}
            </p>
          </motion.div>
        ))}
      </div>
      <div className="card-surface p-4">
        <h3 className="text-lg font-semibold mb-3">Recent Activity</h3>
        <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
          <li>Pending approvals: {loading ? '—' : stats.pending}</li>
          <li>Teachers onboarded: {loading ? '—' : stats.teachers}</li>
          <li>Appointments today: {loading ? '—' : stats.todaysAppointments}</li>
        </ul>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card-surface p-4 space-y-3">
          <h3 className="text-lg font-semibold">Pending Students</h3>
          {loading && <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p>}
          {!loading && (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
              {stats.pending === 0 && <p className="text-sm text-[var(--color-text-secondary)]">No pending approvals.</p>}
              {stats.pending > 0 &&
                pendingList?.map((p) => (
                  <div key={p.id || p.uid} className="border border-white/10 rounded-lg px-3 py-2">
                    <p className="font-semibold">{p.displayName}</p>
                    <p className="text-xs text-[var(--color-text-secondary)]">{p.email}</p>
                  </div>
                ))}
            </div>
          )}
        </div>
        <div className="card-surface p-4 space-y-3">
          <h3 className="text-lg font-semibold">Recent Teachers</h3>
          {loading && <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p>}
          {!loading && (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
              {recentTeachers.map((t) => (
                <div key={t.id || t.uid} className="border border-white/10 rounded-lg px-3 py-2">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-[var(--color-text-secondary)]">{t.email}</p>
                </div>
              ))}
              {recentTeachers.length === 0 && (
                <p className="text-sm text-[var(--color-text-secondary)]">No teachers found.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default AdminDashboard
