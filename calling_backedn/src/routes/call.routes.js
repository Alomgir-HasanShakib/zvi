import express from "express";
import {
  uploadCallData,
  startCallingProcess,
  initiateCallProcess,
  submitResponse,
  getAllCallDataForAdmin,
  getAutoAssignedCall,
  getCompletedCallReport,
  dialShreeCallDataHook,
} from "../controllers/call.controller.js";
import { authorize, protect } from "../middleware/auth.js";

const router = express.Router();

router.post(
  "/upload",
  protect,
  authorize("superadmin", "admin"),
  uploadCallData,
);

router.get(
  "/admin/all",
  protect,
  authorize("superadmin", "admin"),
  getAllCallDataForAdmin,
);
router.get(
  "/admin/completed-report",
  protect,
  authorize("superadmin", "admin"),
  getCompletedCallReport,
);

router.get("/agent/next", protect, getAutoAssignedCall);
router.post("/agent/:callDataId/start", protect, startCallingProcess);
router.post("/agent/:callDataId/initiate", protect, initiateCallProcess);
router.post("/dial-shree-call-data-hook", dialShreeCallDataHook);
router.post("/agent/:callDataId/submit", protect, submitResponse);

export default router;
