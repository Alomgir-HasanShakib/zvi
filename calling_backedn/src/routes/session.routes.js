import express from 'express';
import { startBreak, endBreak, getSessions } from '../controllers/session.controller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getSessions);
router.post('/break', protect, startBreak);
router.patch('/break', protect, endBreak);

export default router;