import express from 'express';
import {
  createContactMessage,
  deleteContactMessage,
  getContactMessages,
  markMessageRead,
} from '../controllers/contactController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { contactLimiter } from '../middleware/rateLimitMiddleware.js';

const router = express.Router();

router
  .route('/')
  .post(contactLimiter, createContactMessage)
  .get(protectAdmin, getContactMessages);

router.patch('/:id/read', protectAdmin, markMessageRead);
router.delete('/:id', protectAdmin, deleteContactMessage);

export default router;
