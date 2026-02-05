import express from 'express';
import { exportSurveyData, exportUserActivity } from '../controllers/export.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/survey/:surveyId', 
  protect, 
  authorize('superadmin', 'admin'), 
  exportSurveyData
);

router.get('/activity/:userId', 
  protect, 
  authorize('superadmin', 'admin'), 
  exportUserActivity
);

export default router;