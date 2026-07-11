function CounterCard({ title, value, suffix = "" }) {
  return (
    <div className="card stat-card">
      <div className="metric-title">{title}</div>
      <div className="metric-value">
        {value}{suffix}
      </div>
    </div>
  );
}

export default CounterCard;