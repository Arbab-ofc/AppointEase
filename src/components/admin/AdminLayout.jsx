import { Outlet } from 'react-router-dom'
import Navbar from '../common/Navbar'

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="card-surface p-4 sm:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
