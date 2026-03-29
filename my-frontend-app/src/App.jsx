import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import LoginForm from './components/LoginForm'
import LogoutButton from './components/LogoutButton'
import TodoList from './components/TodoList'

const AUTH_USERNAME = 'admin'
const AUTH_PASSWORD = 'password123'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState('')

  const handleLogin = (enteredUsername, enteredPassword) => {
    const isValid =
      enteredUsername === AUTH_USERNAME && enteredPassword === AUTH_PASSWORD

    if (isValid) {
      setIsAuthenticated(true)
      setUsername(enteredUsername)
    }

    return isValid
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUsername('')
  }

  return (
    <div className="app-shell">
      <Header isAuthenticated={isAuthenticated} username={username} />

      <main className="app-content">
        {!isAuthenticated ? (
          <LoginForm onLogin={handleLogin} />
        ) : (
          <section className="workspace" aria-label="Todo workspace">
            <div className="workspace-actions">
              <LogoutButton onLogout={handleLogout} />
            </div>
            <TodoList />
          </section>
        )}
      </main>
    </div>
  )
}

export default App
