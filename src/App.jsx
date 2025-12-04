import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Loader from './components/common/Loader'
import ProtectedRoute from './components/common/ProtectedRoute'
import AuthRedirect from './components/common/AuthRedirect'
import Footer from './components/common/Footer'
import AdminLayout from './components/admin/AdminLayout'
import TeacherLayout from './components/teacher/TeacherLayout'
import StudentLayout from './components/student/StudentLayout'
import { Navigate } from 'react-router-dom'

const Home = lazy(() => import('./pages/Home'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const RegisterTeacher = lazy(() => import('./pages/RegisterTeacher'))
const CreateAdmin = lazy(() => import('./pages/CreateAdmin'))
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'))
const VerifyEmail = lazy(() => import('./pages/VerifyEmail'))
const PendingApproval = lazy(() => import('./pages/PendingApproval'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Profile = lazy(() => import('./pages/Profile'))
const ManageUsers = lazy(() => import('./components/admin/ManageUsers'))

const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'))
const AddTeacher = lazy(() => import('./components/admin/AddTeacher'))
const ManageTeachers = lazy(() => import('./components/admin/ManageTeachers'))
const ApproveStudents = lazy(() => import('./components/admin/ApproveStudents'))

const TeacherDashboard = lazy(() => import('./components/teacher/TeacherDashboard'))
const ScheduleAppointment = lazy(() => import('./components/teacher/ScheduleAppointment'))
const ManageAppointments = lazy(() => import('./components/teacher/ManageAppointments'))
const ViewMessages = lazy(() => import('./components/teacher/ViewMessages'))
const TeacherProfileMissing = lazy(() => import('./pages/TeacherProfileMissing'))

const StudentDashboard = lazy(() => import('./components/student/StudentDashboard'))
const SearchTeacher = lazy(() => import('./components/student/SearchTeacher'))
const BookAppointment = lazy(() => import('./components/student/BookAppointment'))
const MyAppointments = lazy(() => import('./components/student/MyAppointments'))
const SendMessage = lazy(() => import('./components/student/SendMessage'))

function App() {
  return (
    <Router>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route
            path="/login"
            element={
              <AuthRedirect>
                <Login />
              </AuthRedirect>
            }
          />
          <Route
            path="/register"
            element={
              <AuthRedirect>
                <Register />
              </AuthRedirect>
            }
          />
          <Route
            path="/register-teacher"
            element={
              <AuthRedirect>
                <RegisterTeacher />
              </AuthRedirect>
            }
          />
          <Route path="/create-admin" element={<CreateAdmin />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/pending-approval" element={<PendingApproval />} />
          <Route path="/teacher-profile-missing" element={<TeacherProfileMissing />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="add-teacher" element={<AddTeacher />} />
            <Route path="approve-students" element={<ApproveStudents />} />
          </Route>

          <Route
            path="/teacher"
            element={
              <ProtectedRoute role="teacher">
                <TeacherLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<TeacherDashboard />} />
            <Route path="schedule" element={<ScheduleAppointment />} />
            <Route path="appointments" element={<ManageAppointments />} />
            <Route path="messages" element={<ViewMessages />} />
          </Route>

          <Route
            path="/student"
            element={
              <ProtectedRoute role="student" requireApproval>
                <StudentLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<StudentDashboard />} />
            <Route path="search" element={<SearchTeacher />} />
            <Route path="book/:teacherId" element={<BookAppointment />} />
            <Route path="appointments" element={<MyAppointments />} />
            <Route path="messages" element={<SendMessage />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </Router>
  )
}

export default App
