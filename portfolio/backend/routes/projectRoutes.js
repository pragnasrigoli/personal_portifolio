import express from 'express';
import {
  createProject,
  deleteProject,
  getProjectById,
  getProjects,
  updateProject,
} from '../controllers/projectController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getProjects).post(protectAdmin, createProject);
router
  .route('/:id')
  .get(getProjectById)
  .put(protectAdmin, updateProject)
  .delete(protectAdmin, deleteProject);

export default router;
