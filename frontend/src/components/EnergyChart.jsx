import { AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { cpu: 20, energy: 30 },
  { cpu: 40, energy: 45 },
  { cpu: 60, energy: 55 },
  { cpu: 80, energy: 72 },
  { cpu: 100, energy: 88 }
];

function EnergyChart() {
  return (
    <AreaChart width={450} height={300} data={data}>
      <XAxis dataKey="cpu"/>
      <YAxis/>
      <Tooltip/>
      <Area dataKey="energy"/>
    </AreaChart>
  );
}

export default EnergyChart;