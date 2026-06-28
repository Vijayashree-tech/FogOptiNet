import { useState, useEffect } from "react";

const INITIAL_NODES = [
  { id: 1, name: "Edge Node 1",  cpu: 45 },
  { id: 2, name: "Fog Node 1",   cpu: 76 },
  { id: 3, name: "Fog Node 2",   cpu: 62 },
  { id: 4, name: "Cloud Node",   cpu: 25 },
];

function getLevel(pct) {
  if (pct >= 80) return { cls: "high",    status: "danger",  label: "Critical" };
  if (pct >= 60) return { cls: "mid",     status: "warning", label: "Warning"  };
  return             { cls: "low",     status: "ok",     label: "Healthy"  };
}

export default function Nodes({ addNotification }) {
  const [nodes, setNodes] = useState(INITIAL_NODES);

  // Real-time simulation: update CPU every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(n => {
        const delta = Math.floor(Math.random() * 11) - 5; // ±5
        const newCpu = Math.min(100, Math.max(5, n.cpu + delta));

        // Fire notification if crossing 80%
        if (n.cpu < 80 && newCpu >= 80) {
          addNotification({
            id: Date.now() + n.id,
            type: "error",
            text: `${n.name} CPU crossed 80%! (${newCpu}%)`,
            time: "just now",
          });
        }
        return { ...n, cpu: newCpu };
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, [addNotification]);

  return (
    <div>
      <h1 className="page-title">Fog Nodes</h1>
      <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "24px", marginTop: "-16px" }}>
        Live · updates every 3 seconds
      </p>
      <div className="card-grid">
        {nodes.map(n => {
          const { cls, status, label } = getLevel(n.cpu);
          return (
            <div key={n.id} className="card node-card">
              <div className="node-label">
                <span className="node-name">{n.name}</span>
                <span className="node-pct">{n.cpu}%</span>
              </div>
              <div className="progress-track">
                <div className={`progress-fill ${cls}`} style={{ width: `${n.cpu}%` }} />
              </div>
              <span className={`node-status ${status}`}>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
