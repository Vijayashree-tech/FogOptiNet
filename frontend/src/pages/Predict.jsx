import { useState } from "react";
import axios from "axios";

function Predict() {
  const [form, setForm] = useState({
    cpu: "",
    memory: "",
    latency: "",
    jitter: "",
    task: ""
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const predict = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/predict", {
        "CPU_Usage(%)": Number(form.cpu),
        "Memory_Usage(MB)": Number(form.memory),
        "Network_Latency(ms)": Number(form.latency),
        "Jitter(ms)": Number(form.jitter),
        "Task_Execution_Time(ms)": Number(form.task)
      });

      setResult(res.data);
    } catch (err) {
      alert("Backend not running / CORS issue");
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Resource Allocation</h2>

      <div className="form">
        <input name="cpu" placeholder="CPU Usage" onChange={handleChange} />
        <input name="memory" placeholder="Memory Usage" onChange={handleChange} />
        <input name="latency" placeholder="Latency" onChange={handleChange} />
        <input name="jitter" placeholder="Jitter" onChange={handleChange} />
        <input name="task" placeholder="Task Execution Time" onChange={handleChange} />

        <button onClick={predict}>Predict</button>
      </div>

      {result && (
        <div className="result-card">
          <p>ML Tier: {result.ml_prediction_tier}</p>
          <p>Final Node: {result.final_fog_node}</p>
          <p>Energy: {result.energy_consumed}</p>
          <p>QoS: {result.qos_status}</p>
        </div>
      )}
    </div>
  );
}

export default Predict;