import express from 'express';
import { getSurveyStats, getProductivityStats } from '../controllers/analytics.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/survey/:surveyId', protect, authorize('superadmin', 'admin'), getSurveyStats);
router.get('/productivity', protect, getProductivityStats);

export default router;