const express = require("express");
const cors = require("cors");

const app = express();

// Enable CORS
app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Test server is running!");
});

// Test auth routes without database
app.post("/api/user/register", (req, res) => {
    console.log("Registration request:", req.body);
    res.json({ message: "Registration endpoint working", data: req.body });
});

app.post("/api/user/login", (req, res) => {
    console.log("Login request:", req.body);
    res.json({ message: "Login endpoint working", data: req.body });
});

app.post("/api/user/reset-password", (req, res) => {
    console.log("Reset password request:", req.body);
    res.json({ message: "Reset password endpoint working", data: req.body });
});

app.listen(5001, () => {
    console.log("Test server running on port 5001");
});