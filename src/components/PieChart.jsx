import { PieChart, Pie, Tooltip } from "recharts";

export default function PieChartComp({ sales }) {
  const data = Object.values(
    sales.reduce((acc, s) => {
      acc[s.category] = acc[s.category] || { name: s.category, value: 0 };
      acc[s.category].value += s.total;
      return acc;
    }, {})
  );

  return (
    <PieChart width={400} height={300}>
      <Pie data={data} dataKey="value" nameKey="name" />
      <Tooltip />
    </PieChart>
  );
}
