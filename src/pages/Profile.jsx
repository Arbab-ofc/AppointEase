import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import Navbar from '../components/common/Navbar'
import { PAGE_VARIANTS } from '../utils/constants'
import { useAuth } from '../hooks/useAuth'
import { updateProfile as updateUserProfile } from '../services/userService'
import { changePassword } from '../services/authService'

const Profile = () => {
  const { currentUser } = useAuth()
  const [form, setForm] = useState({ displayName: '', department: '', photoURL: '' })
  const [loading, setLoading] = useState(false)
  const [pwd, setPwd] = useState({ old: '', next: '' })

  useEffect(() => {
    if (currentUser) {
      setForm({
        displayName: currentUser.displayName || '',
        department: currentUser.department || '',
        photoURL: currentUser.photoURL || '',
      })
    }
  }, [currentUser])

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSave = async (e) => {
    e.preventDefault()
    if (!currentUser) return
    setLoading(true)
    try {
      await updateUserProfile(currentUser.uid, { ...form })
      toast.success('Profile updated')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (!pwd.old || !pwd.next) return toast.error('Enter both current and new password')
    try {
      await changePassword(pwd.old, pwd.next)
      toast.success('Password updated')
      setPwd({ old: '', next: '' })
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Navbar />
      <motion.main variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="card-surface p-6 space-y-4">
          <h1 className="text-2xl font-bold">My Profile</h1>
          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-sm text-[var(--color-text-secondary)]">Full Name</label>
              <input
                name="displayName"
                value={form.displayName}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Department</label>
              <input
                name="department"
                value={form.department}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Photo URL</label>
              <input
                name="photoURL"
                value={form.photoURL}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
              />
            </div>
            <div className="sm:col-span-2 flex items-center gap-3">
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 rounded-lg bg-[var(--color-highlight)] text-white disabled:opacity-60"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
        <div className="card-surface p-6 space-y-4">
          <h2 className="text-xl font-semibold">Change Password</h2>
          <form onSubmit={handlePasswordChange} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">Current Password</label>
              <input
                type="password"
                value={pwd.old}
                onChange={(e) => setPwd((prev) => ({ ...prev, old: e.target.value }))}
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="text-sm text-[var(--color-text-secondary)]">New Password</label>
              <input
                type="password"
                value={pwd.next}
                onChange={(e) => setPwd((prev) => ({ ...prev, next: e.target.value }))}
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--color-highlight)] text-white">
                Update Password
              </button>
            </div>
          </form>
        </div>
      </motion.main>
    </div>
  )
}

export default Profile
