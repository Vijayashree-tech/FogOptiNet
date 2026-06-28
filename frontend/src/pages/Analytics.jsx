import { PieChart, Pie, Tooltip, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts";

const pieData = [
  { name: "Edge",  value: 30 },
  { name: "Fog1",  value: 40 },
  { name: "Fog2",  value: 20 },
  { name: "Cloud", value: 10 },
];

const COLORS = ["#38bdf8", "#818cf8", "#34d399", "#f59e0b"];

const areaData = [
  { cpu: 20,  energy: 30 },
  { cpu: 40,  energy: 45 },
  { cpu: 60,  energy: 55 },
  { cpu: 80,  energy: 72 },
  { cpu: 100, energy: 88 },
];

export default function Analytics() {
  return (
    <div>
      <h1 className="page-title">Analytics</h1>
      <div className="card-grid">

        <div className="chart-box">
          <h3>Resource Allocation Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#e2e8f0" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>CPU vs Energy Consumption</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#38bdf8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="cpu" stroke="#475569" tick={{ fontSize: 12 }} label={{ value: "CPU %", position: "insideBottom", offset: -2, fill: "#64748b", fontSize: 12 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#e2e8f0" }} />
              <Legend wrapperStyle={{ fontSize: "13px", color: "#94a3b8" }} />
              <Area type="monotone" dataKey="energy" stroke="#38bdf8" fill="url(#colorEnergy)" strokeWidth={2} name="Energy (W)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}
