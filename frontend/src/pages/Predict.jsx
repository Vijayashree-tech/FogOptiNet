import { useState, useContext } from "react";
import axios from "axios";
import { DataContext } from "../context/DataContext";

const FIELDS = [
  {
    key: "cpu",
    label: "CPU Utilization (%)",
    placeholder: "e.g. 65",
  },
  {
    key: "memory",
    label: "Memory Usage (%)",
    placeholder: "e.g. 72",
  },
  {
    key: "latency",
    label: "Network Latency (ms)",
    placeholder: "e.g. 30",
  },
  {
    key: "jitter",
    label: "Jitter (ms)",
    placeholder: "e.g. 5",
  },
  {
    key: "exec",
    label: "Task Execution Time (s)",
    placeholder: "e.g. 2",
  },
];

function exportToCSV(history) {
  const headers = [
    "#",
    "CPU",
    "Memory",
    "Latency",
    "Jitter",
    "Execution",
    "Tier",
    "Node",
    "Energy",
    "QoS",
    "Time",
  ];

  const rows = history.map((r, i) => [
    i + 1,
    r.cpu,
    r.memory,
    r.latency,
    r.jitter,
    r.execution,
    r.ml_prediction_tier,
    r.final_fog_node,
    r.energy_consumed,
    r.qos_status,
    r.time,
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.join(","))
    .join("\n");

  const blob = new Blob([csv], {
    type: "text/csv",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = "FogOptiNet_Predictions.csv";

  a.click();

  URL.revokeObjectURL(url);
}

export default function Predict({ addToast, addNotification }) {

  const { addPrediction } = useContext(DataContext);

  const [data, setData] = useState({});

  const [errors, setErrors] = useState({});

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useState(() => {

    try {

      return JSON.parse(
        localStorage.getItem("fog_history") || "[]"
      );

    } catch {

      return [];

    }

  });

  const validate = () => {

    const e = {};

    FIELDS.forEach((field) => {

      const value = Number(data[field.key]);

      if (!data[field.key])

        e[field.key] = "Required";

      else if (isNaN(value) || value < 0)

        e[field.key] = "Enter a valid positive number";

    });

    setErrors(e);

    return Object.keys(e).length === 0;
  };

  const predict = async () => {

    if (!validate()) {

      addToast("Please fill all fields correctly.", "error");

      return;

    }

    setLoading(true);

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/predict",
        {
          cpu_utilization: Number(data.cpu),
          memory_usage: Number(data.memory),
          network_latency: Number(data.latency),
          jitter: Number(data.jitter),
          task_execution_time: Number(data.exec),
        }
      );

      const prediction = {

        ...res.data,

        cpu: Number(data.cpu),

        memory: Number(data.memory),

        latency: Number(data.latency),

        jitter: Number(data.jitter),

        execution: Number(data.exec),

        time: new Date().toLocaleTimeString(),

      };

      setResult(prediction);

      addPrediction(prediction);

      const updatedHistory = [
        prediction,
        ...history,
      ].slice(0, 20);

      setHistory(updatedHistory);

      localStorage.setItem(
        "fog_history",
        JSON.stringify(updatedHistory)
      );

      addToast(
        "Prediction Successful",
        "success"
      );

      addNotification({

        id: Date.now(),

        type: "info",

        text:
          "Allocated to " +
          prediction.final_fog_node,

        time: "Just now",

      });

    } catch (err) {

      addToast(
        "Cannot connect to FastAPI Server",
        "error"
      );

      console.log(err);

    }

    setLoading(false);
  };

  const clearHistory = () => {

    setHistory([]);

    localStorage.removeItem("fog_history");

  };

  return (
    <div>

      <h1 className="page-title">
        Resource Allocation
      </h1>

      <div className="predict-layout">

        <div className="form-container">

          {FIELDS.map((field) => (

            <label key={field.key}>

              {field.label}

              <input
                placeholder={field.placeholder}
                value={data[field.key] || ""}
                onChange={(e) => {

                  setData({

                    ...data,

                    [field.key]: e.target.value,

                  });

                  setErrors({

                    ...errors,

                    [field.key]: "",

                  });

                }}
              />

              {errors[field.key] && (

                <span className="input-error-msg">

                  {errors[field.key]}

                </span>

              )}

            </label>

          ))}

          <button
            className="predict-btn"
            onClick={predict}
            disabled={loading}
          >

            {loading ? (
              <>
                <span className="spinner"></span>

                Predicting...
              </>
            ) : (
              "⚡ Predict"
            )}

          </button>

        </div>

        {result && (

          <div className="result-card">

            <h3>Prediction Result</h3>

            <div className="result-row">
              <span className="result-label">
                ML Prediction
              </span>

              <span className="result-value">
                {result.ml_prediction_tier}
              </span>
            </div>

            <div className="result-row">
              <span className="result-label">
                Fog Node
              </span>

              <span className="result-value">
                {result.final_fog_node}
              </span>
            </div>

            <div className="result-row">
              <span className="result-label">
                Energy Consumed
              </span>

              <span className="result-value">
                {result.energy_consumed} W
              </span>
            </div>

            <div className="result-row">

              <span className="result-label">

                QoS Status

              </span>

              <span
                className={
                  result.qos_status === "Excellent" ||
                  result.qos_status === "Good"
                    ? "qos-pass"
                    : "qos-fail"
                }
              >
                {result.qos_status}
              </span>

            </div>

          </div>

        )}

      </div>

      {history.length > 0 && (

        <div className="history-section">

          <div className="history-header">

            <h2>

              Prediction History

            </h2>

            <button
              className="export-btn"
              onClick={() =>
                exportToCSV(history)
              }
            >

              ⬇ Export CSV

            </button>

          </div>

          <div className="history-table-wrap">

            <table>

              <thead>

                <tr>

                  <th>#</th>

                  <th>Tier</th>

                  <th>Node</th>

                  <th>Energy</th>

                  <th>QoS</th>

                  <th>Time</th>

                </tr>

              </thead>

              <tbody>

                {history.map((row, index) => (

                  <tr key={index}>

                    <td>{index + 1}</td>

                    <td>{row.ml_prediction_tier}</td>

                    <td>{row.final_fog_node}</td>

                    <td>{row.energy_consumed} W</td>

                    <td>

                      <span
                        className={
                          row.qos_status === "Excellent" ||
                          row.qos_status === "Good"
                            ? "qos-pass"
                            : "qos-fail"
                        }
                      >

                        {row.qos_status}

                      </span>

                    </td>

                    <td>{row.time}</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          <button
            className="clear-history-btn"
            onClick={clearHistory}
          >

            🗑 Clear History

          </button>

        </div>

      )}

    </div>
  );
}