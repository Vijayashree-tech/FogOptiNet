import { NavLink } from "react-router-dom";

export default function Sidebar({ onLogout, onThemeToggle, theme }) {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">FogOptiNet</div>
      <nav>
        <NavLink to="/" end>🏠 Dashboard</NavLink>
        <NavLink to="/predict">⚡ Resource Allocation</NavLink>
        <NavLink to="/analytics">📊 Analytics</NavLink>
        <NavLink to="/nodes">🖥 Fog Nodes</NavLink>
        <NavLink to="/about">ℹ️ About</NavLink>
      </nav>
      <div className="sidebar-bottom">
        <button className="theme-toggle" onClick={onThemeToggle}>
          {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
        <button className="logout-btn" onClick={onLogout}>🚪 Logout</button>
      </div>
    </div>
  );
}
