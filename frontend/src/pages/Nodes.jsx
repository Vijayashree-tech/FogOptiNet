import { useState, useEffect, useCallback } from "react";

const INITIAL_NODES = [
  { id: 1, name: "Edge Node 1", icon: "⚡", cpu: 45, mem: 62, latency: 12,  uptime: 99.8, history: [42,45,43,47,45] },
  { id: 2, name: "Fog Node 1",  icon: "🌫", cpu: 76, mem: 74, latency: 28,  uptime: 98.2, history: [68,72,74,76,76] },
  { id: 3, name: "Fog Node 2",  icon: "🌫", cpu: 62, mem: 55, latency: 22,  uptime: 99.1, history: [58,60,61,63,62] },
  { id: 4, name: "Cloud Node",  icon: "☁️", cpu: 25, mem: 40, latency: 80,  uptime: 99.9, history: [20,22,24,26,25] },
];

function getLevel(pct) {
  if (pct >= 80) return { cls: "high", status: "danger",  label: "Critical", color: "#ef4444" };
  if (pct >= 60) return { cls: "mid",  status: "warning", label: "Warning",  color: "#f59e0b" };
  return               { cls: "low",  status: "ok",      label: "Healthy",  color: "#34d399" };
}

// Mini sparkline SVG
function Sparkline({ data, color }) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data);
  const w = 80, h = 36, pts = data.length;
  const points = data
    .map((v, i) => `${(i / (pts - 1)) * w},${h - ((v - min) / (max - min + 1)) * h}`)
    .join(" ");
  return (
    <svg width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <defs>
        <linearGradient id={`sg-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Last point dot */}
      {(() => {
        const last = data[data.length - 1];
        const x = w;
        const y = h - ((last - min) / (max - min + 1)) * h;
        return <circle cx={x} cy={y} r={3} fill={color} />;
      })()}
    </svg>
  );
}

// Circular mini gauge
function MiniGauge({ value, color }) {
  const r = 18, stroke = 4;
  const circ = 2 * Math.PI * r;
  const filled = (value / 100) * circ;
  return (
    <svg width={48} height={48} viewBox="0 0 48 48">
      <circle cx={24} cy={24} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={stroke} />
      <circle
        cx={24} cy={24} r={r} fill="none"
        stroke={color} strokeWidth={stroke}
        strokeDasharray={`${filled} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 24 24)"
        style={{ transition: "stroke-dasharray 0.6s ease" }}
      />
      <text x={24} y={28} textAnchor="middle" fill={color} fontSize={10} fontWeight={700} fontFamily="Arial">
        {value}%
      </text>
    </svg>
  );
}

export default function Nodes({ addNotification }) {
  const [nodes, setNodes]       = useState(INITIAL_NODES);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [refreshing, setRefreshing]   = useState(false);

  const updateNodes = useCallback((prev) =>
    prev.map(n => {
      const delta  = Math.floor(Math.random() * 11) - 5;
      const newCpu = Math.min(100, Math.max(5, n.cpu + delta));
      const newMem = Math.min(100, Math.max(10, n.mem + Math.floor(Math.random() * 7) - 3));
      const newLat = Math.min(200, Math.max(5,  n.latency + Math.floor(Math.random() * 9) - 4));

      if (n.cpu < 80 && newCpu >= 80) {
        addNotification({
          id: Date.now() + n.id,
          type: "error",
          text: `${n.name} CPU crossed 80%! (${newCpu}%)`,
          time: "just now",
        });
      }

      return {
        ...n,
        cpu: newCpu,
        mem: newMem,
        latency: newLat,
        history: [...(n.history || []).slice(-9), newCpu],
      };
    }), [addNotification]);

  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => updateNodes(prev));
      setLastUpdated(new Date());
    }, 3000);
    return () => clearInterval(interval);
  }, [updateNodes]);

  const handleRefresh = () => {
    setRefreshing(true);
    setNodes(prev => updateNodes(prev));
    setLastUpdated(new Date());
    setTimeout(() => setRefreshing(false), 600);
  };

  // Summary counts
  const healthy  = nodes.filter(n => n.cpu < 60).length;
  const warning  = nodes.filter(n => n.cpu >= 60 && n.cpu < 80).length;
  const critical = nodes.filter(n => n.cpu >= 80).length;

  return (
    <div>
      {/* HEADER */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 className="page-title" style={{ marginBottom: 4 }}>Fog Nodes</h1>
          <p style={{ color: "#64748b", fontSize: 13 }}>
            Live · updates every 3s · last updated {lastUpdated.toLocaleTimeString()}
          </p>
        </div>
        <button
          onClick={handleRefresh}
          style={{
            padding: "9px 18px", fontSize: 13, fontWeight: 600,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 10, color: "#94a3b8", cursor: "pointer",
            boxShadow: "none", display: "flex", alignItems: "center", gap: 7,
            transition: "0.2s", transform: refreshing ? "rotate(180deg)" : "none",
          }}
        >
          🔄 {refreshing ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      {/* SUMMARY PILLS */}
      <div style={{ display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
        {[
          { label: "Total",    val: nodes.length, color: "#38bdf8" },
          { label: "Healthy",  val: healthy,       color: "#34d399" },
          { label: "Warning",  val: warning,        color: "#f59e0b" },
          { label: "Critical", val: critical,       color: "#ef4444" },
        ].map(p => (
          <div key={p.label} style={{
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${p.color}33`,
            borderRadius: 10, padding: "8px 20px",
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <span style={{ fontSize: 20, fontWeight: 900, color: p.color, letterSpacing: -1 }}>{p.val}</span>
            <span style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>{p.label}</span>
          </div>
        ))}
      </div>

      {/* NODE CARDS */}
      <div className="card-grid">
        {nodes.map(n => {
          const { cls, status, label, color } = getLevel(n.cpu);
          const memLevel = getLevel(n.mem);
          return (
            <div key={n.id} className="card node-card"
              style={{ borderTop: `2px solid ${color}`, display: "flex", flexDirection: "column", gap: 14 }}>

              {/* CARD HEADER */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 18 }}>{n.icon}</span>
                  <div>
                    <div className="node-name">{n.name}</div>
                    <div style={{ fontSize: 11, color: "#475569", marginTop: 1 }}>Uptime {n.uptime}%</div>
                  </div>
                </div>
                <span className={`node-status ${status}`}>{label}</span>
              </div>

              {/* GAUGES ROW */}
              <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
                <div style={{ textAlign: "center" }}>
                  <MiniGauge value={n.cpu} color={color} />
                  <div style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}>CPU</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <MiniGauge value={n.mem} color={memLevel.color} />
                  <div style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}>Memory</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "#94a3b8", lineHeight: 1 }}>{n.latency}</div>
                  <div style={{ fontSize: 10, color: "#64748b", marginTop: 4 }}>ms latency</div>
                </div>
              </div>

              {/* CPU PROGRESS BAR */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 11, color: "#64748b" }}>CPU Load</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color }}>{n.cpu}%</span>
                </div>
                <div className="progress-track">
                  <div className={`progress-fill ${cls}`} style={{ width: `${n.cpu}%` }} />
                </div>
              </div>

              {/* SPARKLINE */}
              <div>
                <div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>CPU trend</div>
                <Sparkline data={n.history} color={color} />
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
