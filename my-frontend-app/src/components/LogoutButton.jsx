function LogoutButton({ onLogout }) {
  return (
    <button className="btn btn-danger" onClick={onLogout} type="button">
      Logout
    </button>
  )
}

export default LogoutButton
