import { useState } from "react";
import axios from "axios";

const FIELDS = [
  { key: "cpu",     label: "CPU Utilization (%)",   placeholder: "e.g. 65" },
  { key: "memory",  label: "Memory Usage (%)",       placeholder: "e.g. 72" },
  { key: "latency", label: "Network Latency (ms)",   placeholder: "e.g. 30" },
  { key: "jitter",  label: "Jitter (ms)",            placeholder: "e.g. 5"  },
  { key: "exec",    label: "Task Execution Time (s)", placeholder: "e.g. 2" },
];

function exportToCSV(history) {
  const headers = ["#", "Tier", "Node", "Energy", "QoS", "Time"];
  const rows = history.map((r, i) => [
    i + 1, r.ml_prediction_tier, r.final_fog_node,
    r.energy_consumed, r.qos_status, r.time
  ]);
  const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = "predictions.csv"; a.click();
  URL.revokeObjectURL(url);
}

export default function Predict({ addToast, addNotification }) {
  const [data, setData]     = useState({});
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("fog_history") || "[]"); }
    catch { return []; }
  });

  const validate = () => {
    const e = {};
    FIELDS.forEach(f => {
      const v = Number(data[f.key]);
      if (!data[f.key]) e[f.key] = "Required";
      else if (isNaN(v) || v < 0) e[f.key] = "Must be a positive number";
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const predict = async () => {
    if (!validate()) { addToast("Please fix the errors first.", "error"); return; }
    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:8000/predict", {
        cpu_utilization:   Number(data.cpu),
        memory_usage:      Number(data.memory),
        network_latency:   Number(data.latency),
        jitter:            Number(data.jitter),
        task_execution_time: Number(data.exec),
      });
      const r = { ...res.data, time: new Date().toLocaleTimeString() };
      setResult(r);
      const newHistory = [r, ...history].slice(0, 20);
      setHistory(newHistory);
      localStorage.setItem("fog_history", JSON.stringify(newHistory));
      addToast("Prediction complete!", "success");
      addNotification({ id: Date.now(), type: "info", text: `Prediction → ${r.final_fog_node}`, time: "just now" });
    } catch {
      addToast("API error — is the backend running?", "error");
    }
    setLoading(false);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("fog_history");
  };

  return (
    <div>
      <h1 className="page-title">Resource Allocation</h1>

      <div className="predict-layout">
        {/* FORM */}
        <div className="form-container">
          {FIELDS.map(f => (
            <label key={f.key}>
              {f.label}
              <input
                placeholder={f.placeholder}
                value={data[f.key] || ""}
                onChange={e => { setData({ ...data, [f.key]: e.target.value }); setErrors({ ...errors, [f.key]: "" }); }}
              />
              {errors[f.key] && <span className="input-error-msg">{errors[f.key]}</span>}
            </label>
          ))}
          <button className="predict-btn" onClick={predict} disabled={loading}>
            {loading ? <><span className="spinner" /> Predicting…</> : "⚡ Predict"}
          </button>
        </div>

        {/* RESULT */}
        {result && (
          <div className="result-card">
            <h3>Prediction Result</h3>
            <div className="result-row"><span className="result-label">Predicted Tier</span><span className="result-value">{result.ml_prediction_tier}</span></div>
            <div className="result-row"><span className="result-label">Final Node</span><span className="result-value">{result.final_fog_node}</span></div>
            <div className="result-row"><span className="result-label">Energy Consumed</span><span className="result-value">{result.energy_consumed}</span></div>
            <div className="result-row">
              <span className="result-label">QoS Status</span>
              <span className={result.qos_status === "Pass" ? "qos-pass" : "qos-fail"}>{result.qos_status}</span>
            </div>
          </div>
        )}
      </div>

      {/* HISTORY */}
      {history.length > 0 && (
        <div className="history-section">
          <div className="history-header">
            <h2>Prediction History</h2>
            <button className="export-btn" onClick={() => exportToCSV(history)}>⬇ Export CSV</button>
          </div>
          <div className="history-table-wrap">
            <table>
              <thead>
                <tr><th>#</th><th>Tier</th><th>Node</th><th>Energy</th><th>QoS</th><th>Time</th></tr>
              </thead>
              <tbody>
                {history.map((r, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{r.ml_prediction_tier}</td>
                    <td>{r.final_fog_node}</td>
                    <td>{r.energy_consumed}</td>
                    <td><span className={r.qos_status === "Pass" ? "qos-pass" : "qos-fail"}>{r.qos_status}</span></td>
                    <td>{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="clear-history-btn" onClick={clearHistory}>🗑 Clear History</button>
        </div>
      )}
    </div>
  );
}
