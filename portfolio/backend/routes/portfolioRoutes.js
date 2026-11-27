import express from 'express';
import { getPortfolio, updatePortfolio } from '../controllers/portfolioController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getPortfolio).put(protectAdmin, updatePortfolio);

export default router;
