import { useMemo } from 'react'
import { FiHome, FiUsers, FiUserPlus, FiShield } from 'react-icons/fi'
import Sidebar from '../common/Sidebar'
import { logout } from '../../services/authService'

const AdminSidebar = ({ inline = false }) => {
  const items = useMemo(
    () => [
      { label: 'Overview', to: '/admin', icon: <FiHome size={18} /> },
      { label: 'Users', to: '/admin/users', icon: <FiUsers size={18} /> },
      { label: 'Add Teacher', to: '/admin/add-teacher', icon: <FiUserPlus size={18} /> },
      { label: 'Approve Students', to: '/admin/approve-students', icon: <FiShield size={18} /> },
    ],
    [],
  )
  return <Sidebar items={items} onLogout={logout} collapsed={inline} />
}

export default AdminSidebar
