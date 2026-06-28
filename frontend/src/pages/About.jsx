export default function About() {
  return (
    <div>
      <h1 className="page-title">About FogOptiNet</h1>

      <div className="about-hero">
        <h2>Intelligent Fog Resource Allocation</h2>
        <p>
          FogOptiNet is an AI-driven system that dynamically allocates IoT workloads across
          Edge, Fog, and Cloud tiers — minimizing energy consumption while guaranteeing
          Quality of Service (QoS) for real-time applications.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <h3>🎯 Objectives</h3>
          <ul>
            <li>Minimize energy usage across tiers</li>
            <li>Ensure low-latency QoS for IoT tasks</li>
            <li>Dynamically route tasks using ML</li>
            <li>Monitor node health in real time</li>
          </ul>
        </div>

        <div className="about-card">
          <h3>🛠 Tech Stack</h3>
          <ul>
            <li>Frontend: React + Recharts</li>
            <li>Backend: Python FastAPI</li>
            <li>ML Model: Scikit-learn classifier</li>
            <li>Styling: Custom CSS (dark theme)</li>
          </ul>
        </div>

        <div className="about-card">
          <h3>🌐 Architecture</h3>
          <p>
            Three-tier fog architecture: IoT devices at the edge send tasks to the nearest
            Fog node. If resources are insufficient, tasks escalate to Cloud. The ML model
            predicts the optimal tier based on CPU, memory, latency, jitter, and execution time.
          </p>
        </div>

        <div className="about-card">
          <h3>📈 Key Features</h3>
          <ul>
            <li>Real-time node CPU monitoring</li>
            <li>ML-based tier prediction</li>
            <li>Prediction history with CSV export</li>
            <li>Notification alerts for critical nodes</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
