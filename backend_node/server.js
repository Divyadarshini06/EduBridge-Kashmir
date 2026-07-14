import express from "express";
import cors from "cors";
import mysql from "mysql2";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import chat from "./routes/chat.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/chat", chat);

// DB connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "kashmiri_connect"
});
db.connect((err) => {
  if (err) console.log("❌ DB connection error:", err);
  else console.log("✅ MySQL connected!");
});

// Register API
app.post("/api/register", async (req, res) => {
  const { username, email, password, user_type, language } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ error: "Missing fields" });

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length > 0) return res.status(400).json({ error: "Email exists" });

    const hashed = await bcrypt.hash(password, 10);
    db.query(
      "INSERT INTO users (username, email, password, user_type, language_preference) VALUES (?, ?, ?, ?, ?)",
      [username, email, hashed, user_type || "student", language || "english"],
      (err2) => {
        if (err2) return res.status(500).json({ error: err2 });
        res.json({ message: "Registration successful" });
      }
    );
  });
});

// Login API
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length === 0) return res.status(400).json({ error: "User not found" });

    const valid = await bcrypt.compare(password, result[0].password);
    if (!valid) return res.status(400).json({ error: "Wrong password" });

    const token = jwt.sign({ id: result[0].id }, "secret", { expiresIn: "1h" });
    res.json({ message: "Login successful", token });
  });
});

// Chat route placeholder
app.post("/api/chat", (req, res) => {
  const { message } = req.body;
  res.json({ reply: `Echo: ${message}` });
});

// GET profile
app.get("/api/profile", (req, res) => {
  // For demo: get user by id from token, or just return a mock user
  // In production, decode JWT and fetch from DB
  const mockProfile = {
    username: "kashmiri_user",
    email: "user@example.com",
    qualification: "B.Sc.",
    institution: "University of Kashmir",
    percentage: "85"
  };
  res.json(mockProfile);
});

// PUT profile
app.put("/api/profile", (req, res) => {
  // For demo: just echo back the updated profile
  // In production, update DB for the user from JWT
  res.json({ message: "Profile updated", ...req.body });
});

app.listen(5000, () => console.log("🚀 Server running at http://localhost:5000"));
