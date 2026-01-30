import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 10, background: "#222" }}>
      <Link to="/" style={{ color: "#fff", marginRight: 15 }}>Dashboard</Link>
      <Link to="/sales" style={{ color: "#fff" }}>Sales</Link>
    </nav>
  );
}
