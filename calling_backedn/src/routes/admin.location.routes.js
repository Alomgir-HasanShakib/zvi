import express from "express";
import {
  getLiveAgents,
  getAgentHistory,
} from "../controllers/admin.location.controller.js";

import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/admin/location/live",
  protect,
  authorize("superadmin"),
  getLiveAgents
);

router.get(
  "/admin/location/history/:agentId",
  protect,
  authorize("superadmin"),
  getAgentHistory
);

export default router;
