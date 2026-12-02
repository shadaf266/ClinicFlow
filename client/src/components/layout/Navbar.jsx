import { useNavigate } from "react-router-dom";

export default function Navbar({ onMenuClick }) {
  const navigate = useNavigate();

  // TODO (Day 4-5): replace with user from AuthContext and real logout
  const user = { name: "Shadaf", role: "Admin" };

  const handleLogout = () => navigate("/login");

  return (
    <header className="navbar">
      <button
        type="button"
        className="navbar-menu"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        ☰
      </button>

      <div className="navbar-right">
        <div className="navbar-user">
          <span className="navbar-name">{user.name}</span>
          <span className="navbar-role">{user.role}</span>
        </div>
        <button type="button" className="navbar-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}