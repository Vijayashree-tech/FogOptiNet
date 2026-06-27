import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h1>FogOptiNet</h1>

      <Link to="/">Dashboard</Link>
      <Link to="/predict">Resource Allocation</Link>
      <Link to="/analytics">Analytics</Link>
      <Link to="/nodes">Fog Nodes</Link>
      <Link to="/about">About</Link>
    </div>
  );
}

export default Sidebar;