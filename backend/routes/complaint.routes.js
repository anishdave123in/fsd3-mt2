const express = require("express");
const router = express.Router();
const c = require("../controllers/complaint.controller");

router.post("/", c.createComplaint);
router.get("/", c.getComplaints);
router.get("/:id", c.getComplaintById);
router.put("/:id", c.updateComplaint);
router.delete("/:id", c.deleteComplaint);

module.exports = router;
