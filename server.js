const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

/* MySQL Connection */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "student_dashboard"
});

db.connect((err) => {
  if (err) {
    console.log("❌ Database connection failed:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

/* TEST ROUTE (IMPORTANT FOR DEBUGGING 404 ISSUES) */
app.get("/", (req, res) => {
  res.send("Server is running...");
});

/* DASHBOARD API */
app.get("/api/dashboard", (req, res) => {
  res.json({
    courses: [
      { id: 1, name: "Web Development", progress: 80 },
      { id: 2, name: "Java Programming", progress: 65 },
      { id: 3, name: "Database Management", progress: 90 }
    ],
    assignments: [
      "Complete HTML project",
      "Submit DBMS assignment",
      "Prepare Java mini project"
    ],
    attendance: "92%"
  });
});

/* LOGIN API (IMPROVED + FIXED) */
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  console.log("🔐 Login attempt:", email);

  // ⚠️ IMPORTANT: ensure table + column names match your DB
  const sql = "SELECT * FROM students WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, result) => {

    if (err) {
      console.log("❌ Database Error:", err);
      return res.status(500).json({
        success: false,
        message: "Database error"
      });
    }

    if (result.length > 0) {
      // SUCCESS LOGIN
      return res.json({
        success: true,
        message: "Login successful",
        user: {
          name: result[0].name,
          email: result[0].email
        }
      });
    } else {
      // FAILED LOGIN
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }
  });
});

/* Start Server */
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});