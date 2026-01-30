import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function BarChartComp({ sales }) {
  const data = Object.values(
    sales.reduce((acc, s) => {
      acc[s.product] = acc[s.product] || { name: s.product, total: 0 };
      acc[s.product].total += s.total;
      return acc;
    }, {})
  ).sort((a, b) => b.total - a.total).slice(0, 5);

  return (
    <BarChart width={500} height={250} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="total" />
    </BarChart>
  );
}
