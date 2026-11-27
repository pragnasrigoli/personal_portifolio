import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { env } from '../config/env.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const protectAdmin = asyncHandler(async (req, res, next) => {
  let token = null;

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  if (!token) {
    res.status(401);
    throw new Error('Authentication required. No token provided.');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, env.jwtSecret);
  } catch {
    res.status(401);
    throw new Error('Invalid or expired authentication token.');
  }

  const admin = await Admin.findById(decoded.id).select('-password');
  if (!admin || admin.role !== 'admin') {
    res.status(403);
    throw new Error('Access denied. Administrator privileges required.');
  }

  req.admin = admin;
  next();
});
