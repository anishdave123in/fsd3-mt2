const mongoose = require("mongoose");

const CATEGORIES = ["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"];
const STATUSES = ["Pending", "In Progress", "Resolved"];

const complaintSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      minlength: [2, "Student name must be at least 2 characters"],
      maxlength: [80, "Student name must be at most 80 characters"],
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
      uppercase: true,
      match: [/^[A-Za-z0-9\-\/]{3,20}$/, "Roll number must be 3-20 letters, digits, - or /"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: { values: CATEGORIES, message: "Category must be one of: " + CATEGORIES.join(", ") },
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      minlength: [2, "Location must be at least 2 characters"],
      maxlength: [120, "Location must be at most 120 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [10, "Description must be at least 10 characters"],
      maxlength: [1000, "Description must be at most 1000 characters"],
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: "Status must be one of: " + STATUSES.join(", ") },
      default: "Pending",
    },
  },
  { timestamps: true, collection: "complaints" }
);

const Complaint = mongoose.model("Complaint", complaintSchema);

module.exports = Complaint;
module.exports.CATEGORIES = CATEGORIES;
module.exports.STATUSES = STATUSES;
