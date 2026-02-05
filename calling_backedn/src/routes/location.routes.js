import express from "express";
import { locationPing } from "../controllers/location.controller.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/ping", protect, locationPing);

export default router;
