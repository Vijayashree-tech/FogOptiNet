import CounterCard from "../components/CounterCard";
import { useEffect, useState } from "react";

export default function Dashboard({ user }) {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("fog_history") || "[]");
    setHistory(stored);
  }, []);

  const totalRequests = history.length;

  const qosPassed = history.filter(
  (item) =>
    item.qos_status &&
    ["excellent", "good", "pass"].includes(
      item.qos_status.trim().toLowerCase()
    )
).length;

  const qosPercentage =
    totalRequests > 0
      ? ((qosPassed / totalRequests) * 100).toFixed(1)
      : 0;

  const energySaved =
    totalRequests > 0
      ? (
          history.reduce(
            (sum, item) =>
              sum + Number(item.energy_consumed || 0),
            0
          ) / totalRequests
        ).toFixed(1)
      : 0;

  const activeNodes = new Set(
    history.map((item) => item.final_fog_node)
  ).size;

  const latest =
    history.length > 0 ? history[0] : null;

  const nodes = [
    {
      name: "Edge Node",
      cpu: "35%",
      ram: "2.1 GB",
      status: "Healthy",
    },
    {
      name: "Fog Node 1",
      cpu: "64%",
      ram: "4.2 GB",
      status: "Busy",
    },
    {
      name: "Fog Node 2",
      cpu: "82%",
      ram: "5.4 GB",
      status: "Critical",
    },
    {
      name: "Cloud Node",
      cpu: "26%",
      ram: "3.5 GB",
      status: "Healthy",
    },
  ];

  return (
    <div className="dashboard">

      <h1 className="page-title">
        Welcome, {user}
      </h1>

      {/* KPI CARDS */}

      <div className="card-grid">

        <CounterCard
          title="Total Predictions"
          value={totalRequests}
        />

        <CounterCard
          title="QoS Success"
          value={qosPercentage}
          suffix="%"
        />

        <CounterCard
          title="Average Energy"
          value={energySaved}
          suffix=" W"
        />

        <CounterCard
          title="Active Nodes"
          value={activeNodes}
        />

      </div>

      {/* SYSTEM INFO */}

      <div className="info-grid">

        <div className="card">

          <h2>🩺 System Health</h2>

          <p>
            <strong>Latency:</strong>{" "}
            {latest
              ? `${Math.floor(Math.random() * 15 + 15)} ms`
              : "--"}
          </p>

          <p>
            <strong>Response Time:</strong>{" "}
            {latest
              ? `${Math.floor(Math.random() * 60 + 80)} ms`
              : "--"}
          </p>

          <p>
            <strong>SLA Compliance:</strong>{" "}
            {qosPercentage}%
          </p>

          <p>
            <strong>System Status:</strong>{" "}
            {qosPercentage >= 90
              ? "Excellent"
              : qosPercentage >= 75
              ? "Stable"
              : "Needs Attention"}
          </p>

        </div>

        <div className="card">

          <h2>⚡ Latest Prediction</h2>

          {latest ? (
            <>

              <p>
                <strong>Allocated Node:</strong>{" "}
                {latest.final_fog_node}
              </p>

              <p>
                <strong>Tier:</strong>{" "}
                {latest.ml_prediction_tier}
              </p>

              <p>
                <strong>Energy:</strong>{" "}
                {latest.energy_consumed}
              </p>

              <p>
                <strong>QoS:</strong>{" "}
                <span
                  className={
                    ["Excellent", "Good", "Pass"].includes(latest.qos_status?.trim().toLowerCase())
                    ? "qos-pass"
                    : "qos-fail"
                  }
                >
                {latest.qos_status}
                </span>
              </p>

            </>
          ) : (
            <p>No predictions available.</p>
          )}

        </div>

      </div>

      {/* NODE STATUS */}

      <div className="table-box">

        <h2>🖥 Fog Nodes Status</h2>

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

            {nodes.map((node, index) => (

              <tr key={index}>

                <td>{node.name}</td>

                <td>{node.cpu}</td>

                <td>{node.ram}</td>

                <td>

                  <span
                    className={
                      node.status === "Healthy"
                        ? "status active"
                        : node.status === "Busy"
                        ? "status idle"
                        : "status overloaded"
                    }
                  >
                    {node.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
      <br></br>

      {/* ALERTS */}

      <div className="alert-card">

        <h2>🚨 Live Alerts</h2>


        {
        (() => {

          const alerts = [];


          history.forEach((item)=>{


          // QoS Failure

          if(
            item.qos_status &&
            item.qos_status.toLowerCase() === "failed"
          ){

          alerts.push(
            `🔴 QoS failure detected at ${item.final_fog_node}`
          );

        }



        // High CPU

        if(Number(item.cpu) > 80){

          alerts.push(
            `⚠️ High CPU usage at ${item.final_fog_node} (${item.cpu}%)`
          );

        }



        // High Latency

        if(Number(item.latency) > 100){

          alerts.push(
            `⚠️ High latency detected (${item.latency} ms)`
          );

        }



        // High Energy

        if(Number(item.energy_consumed) > 100){

          alerts.push(
            `⚠️ High energy consumption at ${item.final_fog_node}`
          );

        }


      });



      return alerts.length === 0 ? (

        <div className="alert-item success">
          ✅ System operating normally. No critical alerts.
        </div>

      ) : (

        alerts.slice(0,5).map(
          (alert,index)=>(

            <div
              key={index}
              className="alert-item"
            >

              {alert}

            </div>

          )
        )

      );


    })()
  }


</div>

    </div>
  );
}