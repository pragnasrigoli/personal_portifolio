import Project from '../models/Project.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { projectSchema, projectUpdateSchema } from '../utils/validators.js';

export const getProjects = asyncHandler(async (req, res) => {
  const { technology, category, search, featured } = req.query;
  const filter = {};

  if (technology && technology !== 'All') {
    filter.technologies = { $regex: new RegExp(`^${String(technology).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') };
  }

  if (category && category !== 'All') {
    filter.category = String(category);
  }

  if (featured === 'true') {
    filter.featured = true;
  }

  if (search && String(search).trim() !== '') {
    const escaped = String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'i');
    filter.$or = [{ title: regex }, { description: regex }, { technologies: regex }, { category: regex }];
  }

  const projects = await Project.find(filter).sort({ featured: -1, createdAt: -1 });

  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects,
  });
});

export const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found.');
  }

  res.status(200).json({
    success: true,
    data: project,
  });
});

export const createProject = asyncHandler(async (req, res) => {
  const payload = projectSchema.parse(req.body);
  const project = await Project.create(payload);

  res.status(201).json({
    success: true,
    message: 'Project created successfully.',
    data: project,
  });
});

export const updateProject = asyncHandler(async (req, res) => {
  const payload = projectUpdateSchema.parse(req.body);

  const project = await Project.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  if (!project) {
    res.status(404);
    throw new Error('Project not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Project updated successfully.',
    data: project,
  });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Project deleted successfully.',
    data: { id: req.params.id },
  });
});
