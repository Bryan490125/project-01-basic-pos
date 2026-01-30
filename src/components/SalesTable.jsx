import { getSales } from "../utils/storage";

export default function SalesTable() {
  const sales = getSales();

  return (
    <table border="1" cellPadding="5">
      <thead>
        <tr>
          <th>Product</th>
          <th>Qty</th>
          <th>Total</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {sales.map((s, i) => (
          <tr key={i}>
            <td>{s.product}</td>
            <td>{s.qty}</td>
            <td>{s.total}</td>
            <td>{s.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
