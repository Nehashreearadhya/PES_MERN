const express = require("express");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/task", require("./routes/taskRoutes"));

connectDB();

app.get("/", (req, res) => {
    res.send("From GET API");
});

app.listen(4000, () => {
    console.log("Server running on port 4000");
});