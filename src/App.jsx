import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './lib/auth.jsx'
import Layout from './components/Layout.jsx'
import Login from './pages/Login.jsx'
import Reports from './pages/Reports.jsx'
import PetitionForm from './pages/PetitionForm.jsx'
import Agenda from './pages/Agenda.jsx'

function Protected({ children }) {
  const { user, ready } = useAuth()
  const location = useLocation()
  if (!ready) return <div className="center-msg">लोड हो रहा है…</div>
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return <Layout>{children}</Layout>
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Protected><Reports /></Protected>} />
      <Route path="/petitions/new" element={<Protected><PetitionForm mode="new" /></Protected>} />
      <Route path="/petitions/:id/edit" element={<Protected><PetitionForm mode="edit" /></Protected>} />
      <Route path="/agenda" element={<Protected><Agenda /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
