import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import DonorDashboard from './pages/DonorDashboard'
import DonorAddFood from './pages/DonorAddFood'
import NGODashboard from './pages/NGODashboard'
import MapPage from './pages/MapPage'

function PrivateRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  if (!user) return <Navigate to="/login" />
  if (role && user.role !== role) return <Navigate to="/login" />
  return children
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/donor" element={
        <PrivateRoute role="DONOR">
          <DonorDashboard />
        </PrivateRoute>
      } />
      <Route path="/donor/add" element={
        <PrivateRoute role="DONOR">
          <DonorAddFood />
        </PrivateRoute>
      } />
      <Route path="/ngo" element={
        <PrivateRoute role="NGO">
          <NGODashboard />
        </PrivateRoute>
      } />
      <Route path="/map" element={<MapPage />} />
    </Routes>
  )
}

export default App