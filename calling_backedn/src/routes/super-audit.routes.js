import express from "express";
import {
  getSingleSurvey,
  getSuperAuditAssigned,
  submitResponse2,
  downloadAllOutputFields,
  getAllOutputs,
  startProcess,
  pullData,
  pushData,
  getSurveySummaryData,
} from "../controllers/super-audit.controller.js";
import { authorize, protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/pull-data", pullData);
router.get("/push-data", pushData);
router.get(
  "/super-audit-summary-data",
  protect,
  authorize("admin", "superadmin"),
  getSurveySummaryData
);
router.get(
  "/get-all-outputs",
  protect,
  authorize("admin", "superadmin"),
  getAllOutputs
);
router.get(
  "/download-response-outputs",
  protect,
  authorize("admin", "superadmin"),
  downloadAllOutputFields
);
router.get("/:id", protect, getSingleSurvey);
router.get("/", protect, getSuperAuditAssigned);
router.get("/start-process/:id", protect, startProcess);
router.post(
  "/response2",
  protect,
  authorize("superaudit", "superadmin"),
  submitResponse2
);

export default router;
