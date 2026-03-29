function Header({ isAuthenticated, username }) {
    return (
        <header className="app-header">
            <h1>Daily Focus Board</h1>
            <p>
                {isAuthenticated
                    ? `Welcome back, ${username}.`
                    : 'Login to access your todo list.'}
            </p>
        </header>
    )
}

export default Header