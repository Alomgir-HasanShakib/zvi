import express from "express";

import {
  uploadFieldCsv,
  assignFieldData,
  getAgentFieldData,
  startFieldWork,
  getPendingFieldDocuments,
  reviewFieldDocument,
  acceptFieldDataWithDocument,
  rejectFieldData,
  getAllFieldDataForAdmin,
} from "../controllers/field.controller.js";
import { protect } from "../middleware/auth.js";
import upload from "../middleware/multer.middleware.js";

const router = express.Router();

/* ===============================
   ADMIN ROUTES
================================ */
router.post("/field/upload", protect, uploadFieldCsv);
router.post("/field/assign", protect, assignFieldData);
router.get("/admin/field/documents", protect, getPendingFieldDocuments);
router.get("/admin/all", protect, getAllFieldDataForAdmin);

/* ===============================
   FIELD AGENT ROUTES
================================ */
router.get("/field/agent", protect, getAgentFieldData);
router.post("/field/agent/:fieldDataId/start", protect, startFieldWork);

router.post(
  "/field/agent/:fieldDataId/accept",
  protect,
  upload.array("files", 5),
  acceptFieldDataWithDocument
);

router.post("/field/agent/:fieldDataId/reject", protect, rejectFieldData);

export default router;
