const express = require("express");
const router = express.Router();

// Temporary in-memory data
let users = [
  { id: 1, name: "Anantha", email: "anantha@example.com" },
  { id: 2, name: "Vijay", email: "vijay@example.com" },
];

// ➕ Create User
router.post("/", (req, res) => {
  const { name, email } = req.body;
  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});

// 📜 Get All Users
router.get("/", (req, res) => {
  res.json(users);
});

// 🔍 Get Single User
router.get("/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// ✏️ Update User
router.put("/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;
  res.json(user);
});

// ❌ Delete User
router.delete("/:id", (req, res) => {
  users = users.filter((u) => u.id !== parseInt(req.params.id));
  res.json({ message: "User deleted successfully" });
});

module.exports = router;