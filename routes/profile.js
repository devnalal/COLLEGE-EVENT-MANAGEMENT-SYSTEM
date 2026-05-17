import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { username } = req.query;
  if (!username) return res.status(400).json({ message: "Username is required" });
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ name: user.fullname, email: user.email, phone: user.phone });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
