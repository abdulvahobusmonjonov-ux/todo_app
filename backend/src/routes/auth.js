import express from "express";
import crypto from "crypto";

const router = express.Router();

// Oddiy xotira-ichi foydalanuvchilar bazasi (demo uchun)
const users = [];

function hashPassword(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

function makeToken(user) {
  return Buffer.from(`${user.id}:${user.email}:${Date.now()}`).toString("base64");
}

// POST /api/auth/register
router.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "Ism, email va parol kiritilishi shart" });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Parol kamida 6 belgidan iborat bo'lishi kerak" });
  }
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(409).json({ error: "Bu email allaqachon ro'yxatdan o'tgan" });
  }

  const user = {
    id: users.length + 1,
    name,
    email,
    passwordHash: hashPassword(password)
  };
  users.push(user);

  const token = makeToken(user);
  res.status(201).json({
    token,
    user: { id: user.id, name: user.name, email: user.email }
  });
});

// POST /api/auth/login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email va parol kiritilishi shart" });
  }

  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.passwordHash !== hashPassword(password)) {
    return res.status(401).json({ error: "Email yoki parol noto'g'ri" });
  }

  const token = makeToken(user);
  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email }
  });
});

// GET /api/auth/me
router.get("/me", (req, res) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "Token topilmadi" });

  try {
    const decoded = Buffer.from(token, "base64").toString();
    const [id, email] = decoded.split(":");
    const user = users.find(u => u.id === parseInt(id) && u.email === email);
    if (!user) return res.status(401).json({ error: "Yaroqsiz token" });
    res.json({ user: { id: user.id, name: user.name, email: user.email } });
  } catch {
    res.status(401).json({ error: "Yaroqsiz token" });
  }
});

export default router;
