import { useState } from "react";
import { Link } from "react-router-dom";
import ComplaintForm from "../components/ComplaintForm.jsx";

export default function SubmitComplaint() {
  const [created, setCreated] = useState(null);

  return (
    <section>
      <h1>Submit a complaint</h1>
      <p className="muted">Report a problem with a campus facility. New complaints start as Pending.</p>
      {created && (
        <div className="alert alert-success">
          Complaint submitted. <Link to={`/complaints/${created._id}`}>View complaint</Link>
        </div>
      )}
      <ComplaintForm onSuccess={setCreated} />
    </section>
  );
}
