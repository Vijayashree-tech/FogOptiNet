function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>

      <div className="card-grid">
        <div className="card">Total Requests: 1250</div>
        <div className="card">QoS Success: 92%</div>
        <div className="card">Energy Saved: 34%</div>
        <div className="card">Active Nodes: 4</div>
      </div>
    </div>
  );
}

export default Dashboard;