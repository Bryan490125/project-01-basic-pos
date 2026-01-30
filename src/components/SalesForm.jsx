import { useState } from "react";
import products from "../data/product-item.json";
import { getSales, saveSales } from "../utils/storage";

export default function SalesForm({ onAdd }) {
  const [productId, setProductId] = useState("");
  const [qty, setQty] = useState(1);
  const [date, setDate] = useState("");

  const product = products.find(p => p.id === Number(productId));
  const total = product ? product.price * qty : 0;

  const submit = e => {
    e.preventDefault();

    const newSale = {
      id: Date.now(),
      product: product.name,
      category: product.category,
      qty: Number(qty),
      price: Number(product.price),
      total: Number(total),
      date
    };

    const sales = getSales();
    saveSales([...sales, newSale]);
    onAdd();
  };

  return (
    <form onSubmit={submit}>
      <select onChange={e => setProductId(e.target.value)} required>
        <option value="">Select Product</option>
        {products.map(p => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>

      <input
        type="number"
        min="1"
        value={qty}
        onChange={e => setQty(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
        required
      />

      <p>Total: ${total}</p>
      <button>Add Sale</button>
    </form>
  );
}
