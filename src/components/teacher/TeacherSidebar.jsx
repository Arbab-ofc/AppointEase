import { useMemo } from 'react'
import { FiHome, FiCalendar, FiClock, FiMail } from 'react-icons/fi'
import Sidebar from '../common/Sidebar'
import { logout } from '../../services/authService'

const TeacherSidebar = ({ collapsed = false }) => {
  const items = useMemo(
    () => [
      { label: 'Dashboard', to: '/teacher', icon: <FiHome size={18} /> },
      { label: 'Schedule', to: '/teacher/schedule', icon: <FiClock size={18} /> },
      { label: 'Appointments', to: '/teacher/appointments', icon: <FiCalendar size={18} /> },
      { label: 'Messages', to: '/teacher/messages', icon: <FiMail size={18} /> },
    ],
    [],
  )
  return <Sidebar items={items} onLogout={logout} collapsed={collapsed} />
}

export default TeacherSidebar
