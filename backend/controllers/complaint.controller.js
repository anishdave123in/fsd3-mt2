const mongoose = require("mongoose");
const Complaint = require("../models/Complaint");
const { CATEGORIES, STATUSES } = require("../models/Complaint");

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Convert Mongoose validation errors into a 400 response
const handleError = (res, err) => {
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: "Validation failed", errors });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: `Invalid value for ${err.path}` });
  }
  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
};

// POST /api/complaints
exports.createComplaint = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ message: "Request body must be a JSON object" });
    }
    const { studentName, rollNumber, email, category, location, description } = req.body;
    // status is always Pending for a new complaint (client cannot override it)
    const complaint = await Complaint.create({
      studentName, rollNumber, email, category, location, description, status: "Pending",
    });
    res.status(201).json(complaint);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/complaints?rollNumber=&category=&status=
exports.getComplaints = async (req, res) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};

    if (typeof rollNumber === "string" && rollNumber.trim()) {
      filter.rollNumber = { $regex: escapeRegex(rollNumber.trim()), $options: "i" };
    }
    if (typeof category === "string" && category.trim()) {
      const cat = category.trim();
      if (!CATEGORIES.includes(cat)) return res.status(400).json({ message: "Invalid category filter" });
      filter.category = cat;
    }
    if (typeof status === "string" && status.trim()) {
      const st = status.trim();
      if (!STATUSES.includes(st)) return res.status(400).json({ message: "Invalid status filter" });
      filter.status = st;
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.status(200).json(complaints);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/complaints/:id
exports.getComplaintById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid complaint id" });
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.status(200).json(complaint);
  } catch (err) {
    handleError(res, err);
  }
};

// PUT /api/complaints/:id
exports.updateComplaint = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid complaint id" });
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ message: "Request body must be a JSON object" });
    }

    const allowed = ["studentName", "rollNumber", "email", "category", "location", "description", "status"];
    const updates = {};
    allowed.forEach((key) => {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    });
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No valid fields provided to update" });
    }

    const complaint = await Complaint.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.status(200).json(complaint);
  } catch (err) {
    handleError(res, err);
  }
};

// DELETE /api/complaints/:id
exports.deleteComplaint = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid complaint id" });
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.status(200).json({ message: "Complaint deleted successfully", id: req.params.id });
  } catch (err) {
    handleError(res, err);
  }
};
