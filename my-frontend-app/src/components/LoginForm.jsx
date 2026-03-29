import { useState } from 'react'

function LoginForm({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const isValid = onLogin(username.trim(), password)

    if (!isValid) {
      setError('Invalid credentials. Use admin / password123.')
      return
    }

    setError('')
    setUsername('')
    setPassword('')
  }

  return (
    <section className="auth-card" aria-label="Login form">
      <h2>Sign in</h2>
      <p className="auth-hint">Username: admin | Password: password123</p>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <div className="actions-row">
          <button className="btn btn-primary" type="submit">
            Login
          </button>
        </div>
      </form>

      {error ? <p className="error-message">{error}</p> : null}
    </section>
  )
}

export default LoginForm
