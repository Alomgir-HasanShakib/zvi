import express from "express";
import {
  getUserActivityReport,
} from "../controllers/report.controller.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/user-activity",
  protect,
  getUserActivityReport
);

export default router;
