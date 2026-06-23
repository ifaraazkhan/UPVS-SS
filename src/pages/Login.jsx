import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth.jsx'

export default function Login() {
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (user) {
    navigate('/', { replace: true })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      login(username, password)
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1 className="login-title">याचिका ट्रैकिंग प्रणाली</h1>
        <p className="login-sub">उत्तर प्रदेश विधान सभा सचिवालय — याचिका समिति</p>

        {error && <div className="alert alert-error">{error}</div>}

        <label className="field">
          <span className="field-label">उपयोगकर्ता नाम (Username)</span>
          <input
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoFocus
            autoComplete="username"
          />
        </label>

        <label className="field">
          <span className="field-label">पासवर्ड (Password)</span>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </label>

        <button className="btn btn-primary btn-block" type="submit">लॉग इन करें</button>

        <div className="login-demo">
          <div className="login-demo-title">डेमो लॉगिन:</div>
          <code>admin / admin123</code>
          <code>clerk / clerk123</code>
          <code>operator / operator123</code>
        </div>
      </form>
    </div>
  )
}
