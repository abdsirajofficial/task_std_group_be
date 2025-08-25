const express = require("express");
const router = express.Router();
const { createStudent, getAllStudents } = require("../controllers/student");

// Route to handle adding a student
router.post("/add", createStudent);

// Route to get all students
router.get("/all", getAllStudents);

module.exports = router;
