import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

function Analytics() {
  const data = [
    { name: "Edge1", tasks: 40 },
    { name: "Fog1", tasks: 70 },
    { name: "Fog2", tasks: 55 },
    { name: "Cloud", tasks: 20 }
  ];

  return (
    <div>
      <h2>Analytics</h2>

      <BarChart width={700} height={350} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="tasks" />
      </BarChart>
    </div>
  );
}

export default Analytics;