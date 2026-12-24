import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge.jsx";
import { getComplaintById, updateComplaint, deleteComplaint } from "../services/complaint.service.js";

const fmt = (d) => new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

export default function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setComplaint(null);
    setError("");
    setMessage("");
    getComplaintById(id)
      .then((data) => { if (!cancelled) setComplaint(data); })
      .catch((e) => { if (!cancelled) setError(e.message); });
    return () => { cancelled = true; };
  }, [id]);

  const changeStatus = async (status) => {
    try {
      setBusy(true);
      setError("");
      setMessage("");
      setComplaint(await updateComplaint(id, { status }));
      setMessage(`Status updated to ${status}.`);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this complaint permanently?")) return;
    try {
      setBusy(true);
      setError("");
      await deleteComplaint(id);
      navigate("/complaints");
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  if (error && !complaint) {
    return (
      <section>
        <div className="alert alert-error">{error}</div>
        <Link to="/complaints">Back to all complaints</Link>
      </section>
    );
  }
  if (!complaint) return <p>Loading...</p>;

  const rows = [
    ["Student name", complaint.studentName],
    ["Roll number", complaint.rollNumber],
    ["Email", complaint.email],
    ["Category", complaint.category],
    ["Location", complaint.location],
    ["Submitted", fmt(complaint.createdAt)],
    ["Last updated", fmt(complaint.updatedAt)],
  ];

  return (
    <section>
      <Link to="/complaints">&larr; Back to all complaints</Link>
      <h1>Complaint details</h1>
      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="card">
        <dl className="details">
          {rows.map(([k, v]) => (
            <div key={k} className="detail-row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          <div className="detail-row">
            <dt>Status</dt>
            <dd><StatusBadge status={complaint.status} /></dd>
          </div>
          <div className="detail-row">
            <dt>Description</dt>
            <dd className="pre">{complaint.description}</dd>
          </div>
        </dl>

        <div className="status-actions">
          <button
            className="btn"
            disabled={busy || complaint.status === "In Progress"}
            onClick={() => changeStatus("In Progress")}
          >
            Mark as in progress
          </button>
          <button
            className="btn btn-primary"
            disabled={busy || complaint.status === "Resolved"}
            onClick={() => changeStatus("Resolved")}
          >
            Mark as resolved
          </button>
          <button className="btn btn-danger" disabled={busy} onClick={handleDelete}>Delete complaint</button>
        </div>
      </div>
    </section>
  );
}
