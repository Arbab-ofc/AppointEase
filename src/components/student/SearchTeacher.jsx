import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiSearch } from 'react-icons/fi'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { listTeachers } from '../../services/teacherService'
import { PAGE_VARIANTS } from '../../utils/constants'

const SearchTeacher = () => {
  const [queryText, setQueryText] = useState('')
  const [teachers, setTeachers] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const load = async () => {
      try {
        const data = await listTeachers()
        setTeachers(data)
      } catch (error) {
        toast.error(error.message)
      }
    }
    load()
  }, [])

  const filtered = teachers.filter((t) => t.name?.toLowerCase().includes(queryText.toLowerCase()))

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-4">
      <h2 className="text-xl font-semibold">Find a Teacher</h2>
      <div className="flex items-center gap-2 p-3 rounded-lg border border-white/10">
        <FiSearch size={18} />
        <input
          placeholder="Search by name"
          className="flex-1 bg-transparent outline-none"
          value={queryText}
          onChange={(e) => setQueryText(e.target.value)}
        />
      </div>
      <div className="grid-responsive">
        {filtered.map((teacher) => (
          <motion.div
            key={teacher.id}
            whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
            className="card-surface p-4 space-y-2"
          >
            <p className="font-semibold">{teacher.name}</p>
            <p className="text-sm text-[var(--color-text-secondary)]">{teacher.department}</p>
            <button
              className="mt-2 px-3 py-2 rounded-lg bg-[var(--color-accent)] text-white text-sm"
              onClick={() => navigate(`/student/book/${teacher.id}`)}
            >
              Book Appointment
            </button>
          </motion.div>
        ))}
        {filtered.length === 0 && <p className="text-sm text-[var(--color-text-secondary)]">No matches.</p>}
      </div>
    </motion.div>
  )
}

export default SearchTeacher
