import StatCard from "../components/StatCard";

export default function Dashboard({ user }) {
  const nodes = [
    { name: "Node 1", cpu: "72%", ram: "4.1GB", status: "Active" },
    { name: "Node 2", cpu: "31%", ram: "2.3GB", status: "Idle" },
    { name: "Node 3", cpu: "85%", ram: "5.2GB", status: "Overloaded" }
  ];

  return (
    <div className="dashboard">
      <h1 className="page-title">Welcome, {user}</h1>

      <div className="card-grid">
        <StatCard title="Total Requests" value="1250" />
        <StatCard title="QoS Success" value="92%" />
        <StatCard title="Energy Saved" value="34%" />
        <StatCard title="Active Nodes" value="4" />
      </div>

      <div className="info-grid">
        <div className="card">
          <h2>System Health</h2>
          <p>Latency: 23 ms</p>
          <p>Response Time: 112 ms</p>
          <p>SLA Compliance: 96%</p>
        </div>

        <div className="card">
          <h2>Prediction Summary</h2>
          <p>Best Node: Node 2</p>
          <p>Expected Latency: 28 ms</p>
          <p>Energy Saved: 18%</p>
        </div>
      </div>

      <div className="table-box">
        <h2>Fog Nodes Status</h2>
        <table>
          <thead>
            <tr>
              <th>Node</th>
              <th>CPU</th>
              <th>RAM</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {nodes.map((node, i) => (
              <tr key={i}>
                <td>{node.name}</td>
                <td>{node.cpu}</td>
                <td>{node.ram}</td>
                <td>{node.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <br></br>
      <div className="card">
        <h2>Alerts</h2>
        <p>⚠ Node 3 CPU above threshold</p>
        <p>⚠ Cloud latency spike detected</p>
      </div>
    </div>
  );
}