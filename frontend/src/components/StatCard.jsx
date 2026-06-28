export default function StatCard({ title, value }) {
  return (
    <div className="card">
      <div className="metric-title">{title}</div>
      <div className="metric-value">{value}</div>
    </div>
  );
}
