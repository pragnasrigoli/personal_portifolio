import express from 'express';
import { getCurrentAdmin, loginAdmin } from '../controllers/authController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { authLimiter } from '../middleware/rateLimitMiddleware.js';

const router = express.Router();

router.post('/login', authLimiter, loginAdmin);
router.get('/me', protectAdmin, getCurrentAdmin);

export default router;
