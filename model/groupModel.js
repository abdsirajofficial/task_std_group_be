const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const groupSchema = new Schema({
    groupId: {
        type: Number,
        unique: true,
        required: true
    },
    taskName: {
        type: String,
        required: true
    },
    fromDate: {
        type: Date,
        required: true
    },
    toDate: {
        type: Date,
        required: true
    },
    students: {
        type: Array, // Adjust the type based on your schema for students
        required: true
    }
});

module.exports = mongoose.model('Group', groupSchema)
