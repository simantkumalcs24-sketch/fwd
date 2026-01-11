import express from "express";
import { getDailyContent, explainText } from "../controllers/aiController.js";
import { getTechMedicine } from "../controllers/aiController.js";
import { getGenreLearning } from "../controllers/aiController.js";




import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/daily-content", getDailyContent);
router.post("/tech-medicine", getTechMedicine);
router.post("/genre-learning", getGenreLearning);

router.post("/explain", protect, explainText);


export default router;
