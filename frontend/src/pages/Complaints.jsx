import { useEffect, useState } from "react";
import ComplaintList from "../components/ComplaintList.jsx";
import { CATEGORIES } from "../components/ComplaintForm.jsx";
import { getComplaints, deleteComplaint } from "../services/complaint.service.js";

const STATUSES = ["Pending", "In Progress", "Resolved"];

export default function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Debounce and ignore stale responses when filters change quickly
  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getComplaints({ rollNumber: search.trim(), category, status });
        if (!cancelled) setComplaints(data);
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [search, category, status]);

  const handleDelete = async (c) => {
    if (!window.confirm(`Delete the complaint from ${c.studentName} (${c.rollNumber})?`)) return;
    try {
      await deleteComplaint(c._id);
      setComplaints((prev) => prev.filter((x) => x._id !== c._id));
    } catch (e) {
      setError(e.message);
    }
  };

  const clear = () => { setSearch(""); setCategory(""); setStatus(""); };

  return (
    <section>
      <h1>All complaints</h1>

      <div className="card filters">
        <input
          type="search"
          placeholder="Search by roll number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search by roll number"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button className="btn" onClick={clear}>Clear filters</button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {loading ? <p>Loading...</p> : <ComplaintList complaints={complaints} onDelete={handleDelete} />}
    </section>
  );
}
