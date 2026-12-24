const Complaint = require("../models/Complaint");

// GET /api/dashboard
exports.getDashboardStats = async (req, res) => {
  try {
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: "Pending" }),
      Complaint.countDocuments({ status: "In Progress" }),
      Complaint.countDocuments({ status: "Resolved" }),
    ]);
    res.status(200).json({ total, pending, inProgress, resolved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};
