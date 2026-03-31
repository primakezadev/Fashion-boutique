import express from "express";
import { add, get } from "../controllers/cart.controller.ts";
import { protect } from "../middlewares/auth.middleware.ts";

const router = express.Router();

router.post("/add", protect, add);
router.get("/", protect, get);

export default router;