import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { updateStreak } from "../controllers/userController.js";

const router = express.Router();
router.post("/streak", protect, updateStreak);
export default router;
