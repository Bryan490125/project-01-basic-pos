import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function LineChartComp({ sales }) {
  const data = sales.map(s => ({ date: s.date, total: s.total }));

  return (
    <LineChart width={500} height={250} data={data}>
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line dataKey="total" />
    </LineChart>
  );
}
