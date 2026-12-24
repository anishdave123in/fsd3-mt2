import { useState } from "react";
import { createComplaint } from "../services/complaint.service.js";

export const CATEGORIES = ["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"];

const EMPTY = { studentName: "", rollNumber: "", email: "", category: "", location: "", description: "" };

function validate(v) {
  const e = {};
  const name = v.studentName.trim();
  const roll = v.rollNumber.trim();
  const email = v.email.trim();
  const loc = v.location.trim();
  const desc = v.description.trim();
  if (name.length < 2 || name.length > 80) e.studentName = "Enter your full name (2-80 characters).";
  if (!/^[A-Za-z0-9\-\/]{3,20}$/.test(roll)) e.rollNumber = "Roll number must be 3-20 letters, digits, - or /.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address.";
  if (!v.category) e.category = "Select a category.";
  if (loc.length < 2 || loc.length > 120) e.location = "Enter the location (2-120 characters).";
  if (desc.length < 10 || desc.length > 1000) e.description = "Describe the problem in 10-1000 characters.";
  return e;
}

export default function ComplaintForm({ onSuccess }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    try {
      setSubmitting(true);
      const payload = {
        studentName: values.studentName.trim(),
        rollNumber: values.rollNumber.trim(),
        email: values.email.trim(),
        category: values.category,
        location: values.location.trim(),
        description: values.description.trim(),
      };
      const created = await createComplaint(payload);
      setValues(EMPTY);
      onSuccess?.(created);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={values[name]} onChange={handleChange} {...props} />
      {errors[name] && <p className="error-text">{errors[name]}</p>}
    </div>
  );

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      {serverError && <div className="alert alert-error">{serverError}</div>}

      <div className="grid-2">
        {field("studentName", "Student name", { type: "text", autoComplete: "name" })}
        {field("rollNumber", "Roll number", { type: "text" })}
      </div>
      <div className="grid-2">
        {field("email", "Email", { type: "email", autoComplete: "email" })}
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={values.category} onChange={handleChange}>
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.category && <p className="error-text">{errors.category}</p>}
        </div>
      </div>
      {field("location", "Location", { type: "text", placeholder: "e.g. Block B, Room 204" })}
      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="5"
          maxLength={1000}
          placeholder="Describe the issue (at least 10 characters)"
          value={values.description}
          onChange={handleChange}
        />
        {errors.description && <p className="error-text">{errors.description}</p>}
      </div>

      <button className="btn btn-primary" type="submit" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit complaint"}
      </button>
    </form>
  );
}
