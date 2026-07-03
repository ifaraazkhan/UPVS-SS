import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth.jsx'

export default function Layout({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-title">याचिका ट्रैकिंग प्रणाली</div>
          <div className="brand-sub">उत्तर प्रदेश विधान सभा सचिवालय — याचिका समिति</div>
        </div>
        <nav className="topnav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            रिपोर्ट / खोज
          </NavLink>
          <NavLink to="/petitions/new" className={({ isActive }) => isActive ? 'active' : ''}>
            नई याचिका
          </NavLink>
          <NavLink to="/agenda" className={({ isActive }) => isActive ? 'active' : ''}>
            कार्यसूची
          </NavLink>
        </nav>
        <div className="user-box">
          <span className="user-name" title={user?.username}>{user?.displayName}</span>
          <button className="btn btn-ghost" onClick={handleLogout}>लॉग आउट</button>
        </div>
      </header>
      <main className="content">{children}</main>
      <footer className="footer">
        <span>MVP डेमो — डेटा इस ब्राउज़र के localStorage में संग्रहीत है।</span>
        <Link to="/" className="link">होम</Link>
      </footer>
    </div>
  )
}
