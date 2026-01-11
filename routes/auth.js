import express from "express";
import passport from "passport";
import { login, register } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);

router.get("/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get("/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    res.redirect(
  `http://localhost:5500/homepage.html?token=${req.user.token}`
);

  }
);

export default router;
