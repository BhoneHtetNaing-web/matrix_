import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "./db.js";

const app = express();
const SECRET = "matrix-secret";

app.use(cors());
app.use(express.json());

app.get("/api/status", (req, res) => {
  res.json({ status: "Matrix Online" });
});

app.post("/api/user", (req, res) => {
  const { username, email, password } = req.body;

  try {
    const stmt = db.prepare(`
      INSERT INTO users (username, email, password)
      VALUES (?, ?, ?)
    `);

    stmt.run(username, email, password);

    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/* ===========================
   REGISTER
=========================== */
app.post("/api/register", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password)
    return res.status(400).json({ message: "Missing fields" });

  try {
    const hashed = await bcrypt.hash(password, 10);

    await db.run(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
      username,
      email,
      hashed
    );

    res.json({ message: "Registered successfully" });
  } catch (err) {
    res.status(400).json({ message: "User already exists" });
  }
});

/* ===========================
   LOGIN
=========================== */
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await db.get("SELECT * FROM users WHERE email = ?", email);
  if (!user) return res.status(400).json({ message: "User not found" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ message: "Wrong password" });

  const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: "2h" });

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
    },
  });
});

/* ===========================
   PROTECTED TEST ROUTE
=========================== */
app.get("/api/profile", async (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: "No token" });

  const token = auth.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET);
    const user = await db.get("SELECT id, username, email FROM users WHERE id = ?", decoded.id);
    res.json(user);
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
});

app.listen(5000, () => {
  console.log("🟢 Server running on http://localhost:5000");
});