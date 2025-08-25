const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const studentSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    studentid: {
        type: Number,
        unique: true,
        required: true,
    },
    class: {
        type: String,
        required: true,
    }
});

module.exports = mongoose.model("Student", studentSchema)
