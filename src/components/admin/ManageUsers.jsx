import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { PAGE_VARIANTS } from '../../utils/constants'
import { listAllUsers, updateUserRole, removeUser, approveStudent } from '../../services/userService'
import { deleteTeacher } from '../../services/teacherService'

const roleOptions = ['admin', 'teacher', 'student']

const ManageUsers = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try {
      const data = await listAllUsers()
      setUsers(data.filter((u) => !u.deletedAt && !u.isRemoved))
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleRoleChange = async (uid, role) => {
    try {
      await updateUserRole(uid, role)
      setUsers((prev) => prev.map((u) => (u.id === uid ? { ...u, role } : u)))
      toast.success('Role updated')
    } catch (error) {
      toast.error(error.message)
    }
  }

  const handleRemove = async (uid, role) => {
    if (!confirm('Remove this user?')) return
    try {
      await removeUser(uid)
      if (role === 'teacher') {
        await deleteTeacher(uid).catch(() => {})
      }
      setUsers((prev) => prev.filter((u) => u.id !== uid))
      toast.success('User removed')
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-4">
      <h2 className="text-xl font-semibold">Manage Users</h2>
      {loading ? <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p> : null}

      {!loading && (
        <>
          {/* Mobile / Tablet cards */}
          <div className="grid gap-3 lg:hidden">
            {users.map((user) => (
              <div key={user.id} className="card-surface p-4 space-y-2">
                <div>
                  <p className="font-semibold">{user.displayName || 'User'}</p>
                  <p className="text-xs text-[var(--color-text-secondary)] break-all">{user.email}</p>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">Role</span>
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="bg-transparent border border-white/10 rounded px-2 py-1 text-[var(--color-text)]"
                  >
                    {roleOptions.map((role) => (
                      <option key={role} value={role} className="text-black">
                        {role}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
                  <span className="px-2 py-1 rounded-full border border-white/10">
                    {user.role}
                  </span>
                  <span className="px-2 py-1 rounded-full border border-white/10">
                    {user.isApproved ? 'Approved' : 'Pending'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleRemove(user.id, user.role)}
                    className="px-3 py-1 rounded-lg border border-[var(--color-highlight)] text-[var(--color-highlight)] text-xs"
                  >
                    Remove
                  </button>
                  {!user.isApproved && (
                    <button
                      onClick={() => handleApprove(user.id)}
                      className="px-3 py-1 rounded-lg border border-white/15 text-xs"
                    >
                      Approve
                    </button>
                  )}
                </div>
              </div>
            ))}
            {users.length === 0 && (
              <p className="text-sm text-[var(--color-text-secondary)]">No users found.</p>
            )}
          </div>

          {/* Desktop cards as well for visual consistency */}
          <div className="hidden lg:grid gap-3">
            {users.map((user) => (
              <div key={user.id} className="card-surface p-4 space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold">{user.displayName || 'User'}</p>
                    <p className="text-xs text-[var(--color-text-secondary)] break-all">{user.email}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
                    <span className="px-2 py-1 rounded-full border border-white/10">
                      {user.role}
                    </span>
                    <span className="px-2 py-1 rounded-full border border-white/10">
                      {user.isApproved ? 'Approved' : 'Pending'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-[var(--color-text-secondary)]">Role</span>
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="bg-transparent border border-white/10 rounded px-2 py-1 text-[var(--color-text)]"
                  >
                    {roleOptions.map((role) => (
                      <option key={role} value={role} className="text-black">
                        {role}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-wrap gap-2">
                  {!user.isApproved && (
                    <button
                      onClick={() => handleApprove(user.id)}
                      className="px-3 py-1 rounded-lg border border-white/15 text-xs"
                    >
                      Approve
                    </button>
                  )}
                  <button
                    onClick={() => handleRemove(user.id, user.role)}
                    className="px-3 py-1 rounded-lg border border-[var(--color-highlight)] text-[var(--color-highlight)] text-xs"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            {users.length === 0 && (
              <p className="text-sm text-[var(--color-text-secondary)]">No users found.</p>
            )}
          </div>
        </>
      )}
    </motion.div>
  )
}

export default ManageUsers
