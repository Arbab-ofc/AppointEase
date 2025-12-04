import { Navigate, Outlet } from 'react-router-dom'
import Loader from './Loader'
import { useAuth } from '../../hooks/useAuth'

const ProtectedRoute = ({ role, requireApproval = false, children }) => {
  const { currentUser, userRole, isApproved, loading } = useAuth()

  if (loading) return <Loader />
  if (!currentUser) return <Navigate to="/login" replace />
  if (!currentUser.emailVerified) return <Navigate to="/verify-email" replace />
  if (role && userRole !== role) return <Navigate to="/" replace />
  if (requireApproval && !isApproved) return <Navigate to="/pending-approval" replace />
  if (role === 'teacher' && !currentUser?.uid) return <Navigate to="/teacher-profile-missing" replace />

  return children || <Outlet />
}

export default ProtectedRoute
