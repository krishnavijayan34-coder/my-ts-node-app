import express from "express";
import { users } from "../config/database";
import { authMiddleware } from "../middleware/auth";

const router = express.Router();


router.get("/", (req, res) => {
  res.json(users);
});


router.get("/:id", (req, res) => {
  const user = users.find(
    u => u.id === Number(req.params.id)
  );

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  res.json(user);
});


router.get("/admin/dashboard", authMiddleware, (req, res) => {
  res.json({
    message: "Welcome Admin Dashboard"
  });
});

export default router;