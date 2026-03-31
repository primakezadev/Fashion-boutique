import express from "express";
import { getProfile } from "../controllers/user.controller.ts";
import { protect } from "../middlewares/auth.middleware.ts";

const router = express.Router();

router.get("/profile", protect, getProfile);

export default router;
