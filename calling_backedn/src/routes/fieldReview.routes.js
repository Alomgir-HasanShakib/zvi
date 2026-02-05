import express from "express";

import {
  getPendingFieldDocuments,
  reviewFieldDocument,
} from "../controllers/fieldReview.controller.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/admin/pending-documents", protect, getPendingFieldDocuments);
router.post("/admin/review/:documentId", protect, reviewFieldDocument);

export default router;
