import { useState, useEffect } from "react";
import { getSales } from "../utils/storage";
import LineChartComp from "../components/LineChart";
import PieChartComp from "../components/PieChart";
import BarChartComp from "../components/BarChart";

export default function Dashboard() {
  const [sales, setSales] = useState([]);
  const [period, setPeriod] = useState("all"); // all | daily | weekly | monthly

  useEffect(() => {
    setSales(getSales());
  }, []);

  // ✅ DEFINE filteredSales (THIS FIXES THE CRASH)
  const filteredSales = sales.filter((s) => {
    if (period === "all") return true;

    const saleDate = new Date(s.date);
    const now = new Date();

    if (period === "daily") {
      return saleDate.toDateString() === now.toDateString();
    }

    if (period === "weekly") {
      const diff = (now - saleDate) / (1000 * 60 * 60 * 24);
      return diff <= 7;
    }

    if (period === "monthly") {
      return (
        saleDate.getMonth() === now.getMonth() &&
        saleDate.getFullYear() === now.getFullYear()
      );
    }

    return true;
  });

  // ✅ FIX NaN
  const totalSales = filteredSales.reduce(
    (sum, s) => sum + Number(s.total || 0),
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      {/* PERIOD FILTER */}
      <select value={period} onChange={(e) => setPeriod(e.target.value)}>
        <option value="all">All</option>
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
        <option value="monthly">Monthly</option>
      </select>

      <h2>Total Sales: ${totalSales.toFixed(2)}</h2>

      <LineChartComp sales={filteredSales} />
      <PieChartComp sales={filteredSales} />
      <BarChartComp sales={filteredSales} />
    </div>
  );
}
