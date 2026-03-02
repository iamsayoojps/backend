import { Router } from "express";
import LoginLog from "../models/LoginLog";

const router = Router();

// Get all login logs with user info
router.get("/", async (req, res) => {
  try {
    const logs = await LoginLog.find()
      .populate("userId", "username email") // populate username and email
      .sort({ timestamp: -1 });

    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
});

export default router;
