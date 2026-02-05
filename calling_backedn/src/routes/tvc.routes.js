import express from "express";

import { authorize, protect } from "../middleware/auth.js";
import {
  downloadAllOutputFields,
  getAllOutputs,
  getTvcAssigned,
  pullData,
  startTvcProcess,
  initiateTVCall,
  submitResponse,
  pushData,
  getTvcSummaryData,
  uploadCallingExcel,
} from "../controllers/tvc.controller.js";

const router = express.Router();

router.get("/pull-data", pullData);
router.get("/push-data", pushData);
router.get("/tvc-summary-data", protect, getTvcSummaryData);
router.get(
  "/",
  protect,
  authorize("superadmin", "admin", "agent"),
  getTvcAssigned
);
router.post(
  "/uploadCsv",
  (req, res, next) => {
    console.log("Route hit: /api/tg/tvc/uploadCsv"); // এটা log হলে route ঠিক
    next();
  },
  uploadCallingExcel
);
router.get(
  "/start-process/:id",
  protect,
  authorize("superadmin", "admin", "agent"),
  startTvcProcess
);
router.post(
  "/init-call",
  protect,
  authorize("agent", "superadmin"),
  initiateTVCall
);
router.post(
  "/:id",
  protect,
  authorize("superadmin", "admin", "agent"),
  submitResponse
);
router.get(
  "/get-all-outputs",
  protect,
  authorize("agent", "superadmin"),
  getAllOutputs
);
router.get(
  "/download-response-outputs",
  protect,
  authorize("admin", "superadmin"),
  downloadAllOutputFields
);

// router.post("/upld", uploadCallingExcel);

export default router;
