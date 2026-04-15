import express, { Request, Response } from "express";
import { login, logout, signup } from "../controllers/authController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post('/logout', logout);

router.get("/protected", authMiddleware, (req: Request, res: Response): void => {
  res.json({ 
    message: "You accessed a protected route", 
    user: (req as any).user, // Optionally define a custom type for req.user
  });
});

export default router;
