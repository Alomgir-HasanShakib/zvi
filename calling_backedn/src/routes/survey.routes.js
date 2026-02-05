import express from "express";
import {
  getSingleSurvey,
  getSurveyAssigned,
  submitResponse2,
  downloadAllOutputFields,
  getAllOutputs,
  startProcess,
  pullData,
  pushData,
  getSurveySummaryData,
} from "../controllers/survey.controller.js";
import { authorize, protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/pull-data", pullData);
router.get("/push-data", pushData);
router.get(
  "/survey-summary-data",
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
router.get("/", protect, getSurveyAssigned);
router.get("/start-process/:id", protect, startProcess);
router.post(
  "/response2",
  protect,
  authorize("audit", "superadmin"),
  submitResponse2
);

export default router;
