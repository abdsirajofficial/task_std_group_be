const express = require("express");
const mongoose = require("mongoose");
const cors = require('cors');
require('dotenv').config();

const app = express();
const studentRoutes = require("./rotus/studentRoutes");
const groupRoutes = require("./rotus/groupRoutes");

app.use(express.json());
app.use(cors());


// MongoDB connection
mongoose.connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected successfully"))
.catch(err => console.error("MongoDB connection error:", err));

console.log(process.env.MONGO_URL);

// Use student routes
app.use("/api/student", studentRoutes);
app.use("/api/groups", groupRoutes);

// Basic route
app.get("/", (req, res) => {
    res.send("Hello world");
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server listening on port " + PORT);
});
