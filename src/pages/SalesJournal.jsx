import SalesForm from "../components/SalesForm";
import SalesTable from "../components/SalesTable";

export default function SalesJournal() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Sales Journal</h1>
      <SalesForm />
      <SalesTable />
    </div>
  );
}
