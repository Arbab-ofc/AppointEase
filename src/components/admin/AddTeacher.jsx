import { useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { addTeacher } from '../../services/teacherService'
import { PAGE_VARIANTS } from '../../utils/constants'

const initialState = {
  name: '',
  email: '',
  department: '',
  subject: '',
  qualification: '',
  experience: '',
  availableSlots: '',
}

const AddTeacher = () => {
  const [form, setForm] = useState(initialState)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await addTeacher({
        name: form.name,
        email: form.email,
        department: form.department,
        subject: form.subject,
        qualification: form.qualification,
        experience: form.experience,
        availableSlots: form.availableSlots.split(',').map((slot) => slot.trim()),
      })
      toast.success('Teacher added successfully')
      setForm(initialState)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-4">
      <h2 className="text-xl font-semibold">Add Teacher</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.keys(initialState).map((field) => (
          <div key={field} className="flex flex-col gap-2">
            <label className="text-sm text-[var(--color-text-secondary)] capitalize">{field}</label>
            <input
              required
              name={field}
              value={form[field]}
              onChange={handleChange}
              className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
            />
          </div>
        ))}
        <div className="sm:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-[var(--color-highlight)] text-white disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Teacher'}
          </button>
        </div>
      </form>
    </motion.div>
  )
}

export default AddTeacher
