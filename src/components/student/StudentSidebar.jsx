import { useMemo } from 'react'
import { FiHome, FiSearch, FiBookOpen, FiMail } from 'react-icons/fi'
import Sidebar from '../common/Sidebar'
import { logout } from '../../services/authService'

const StudentSidebar = ({ collapsed = false }) => {
  const items = useMemo(
    () => [
      { label: 'Dashboard', to: '/student', icon: <FiHome size={18} /> },
      { label: 'Search Teachers', to: '/student/search', icon: <FiSearch size={18} /> },
      { label: 'My Appointments', to: '/student/appointments', icon: <FiBookOpen size={18} /> },
      { label: 'Messages', to: '/student/messages', icon: <FiMail size={18} /> },
    ],
    [],
  )
  return <Sidebar items={items} onLogout={logout} collapsed={collapsed} />
}

export default StudentSidebar
