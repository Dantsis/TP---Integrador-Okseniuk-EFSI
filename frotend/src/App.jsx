import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/NavBar'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import EventosList from './pages/EventosList'
import EventoDetalle from './pages/EventoDetalle'
import Login from './pages/Login'
import Register from './pages/Register'
import MisEventos from './pages/MisEventos'
import CrearEventoForm from './pages/CrearEventoForm'
import UbicacionesList from './pages/UbicacionesList'
import './styles.css'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/eventos" replace />} />
          <Route path="/eventos" element={<EventosList />} />
          <Route path="/eventos/:id" element={<EventoDetalle />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/mis-eventos" element={
            <ProtectedRoute><MisEventos /></ProtectedRoute>
          } />

          <Route path="/crear-evento" element={
            <ProtectedRoute><CrearEventoForm /></ProtectedRoute>
          } />

          <Route path="/ubicaciones" element={
            <ProtectedRoute><UbicacionesList /></ProtectedRoute>
          } />

          <Route path="*" element={<div className="container">404</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
