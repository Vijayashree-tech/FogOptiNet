import { PieChart, Pie, Tooltip } from "recharts";

const data = [
  { name: "Edge", value: 30 },
  { name: "Fog1", value: 40 },
  { name: "Fog2", value: 20 },
  { name: "Cloud", value: 10 }
];

function AllocationChart() {
  return (
    <PieChart width={400} height={300}>
      <Pie data={data} dataKey="value" outerRadius={100}/>
      <Tooltip />
    </PieChart>
  );
}

export default AllocationChart;