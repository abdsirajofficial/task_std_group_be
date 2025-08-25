const Student = require('../model/studentModel');

// Function to create a student
const createStudent = async (req, res) => {
    const { name, studentid, class: studentClass } = req.body;

    if (!name || !studentid || !studentClass) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        const student = new Student({
            name,
            studentid,
            class: studentClass
        });

        const savedStudent = await student.save();

        res.status(201).json(savedStudent);
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while saving the student' });
    }
};

// Function to get all students
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching students' });
    }
};


module.exports = {
    createStudent,
    getAllStudents
};
