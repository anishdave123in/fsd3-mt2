import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";

const fmt = (d) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function ComplaintList({ complaints, onDelete }) {
  if (!complaints.length) {
    return <div className="card empty">No complaints match these filters.</div>;
  }
  return (
    <div className="card table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Roll number</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            <th>Submitted</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c._id}>
              <td>{c.studentName}</td>
              <td>{c.rollNumber}</td>
              <td>{c.category}</td>
              <td>{c.location}</td>
              <td><StatusBadge status={c.status} /></td>
              <td>{fmt(c.createdAt)}</td>
              <td className="actions">
                <Link className="btn btn-small" to={`/complaints/${c._id}`}>View</Link>
                <button className="btn btn-small btn-danger" onClick={() => onDelete(c)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
