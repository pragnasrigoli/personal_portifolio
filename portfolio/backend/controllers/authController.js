import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { env } from '../config/env.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { loginSchema } from '../utils/validators.js';

const signToken = (adminId) =>
  jwt.sign({ id: adminId, role: 'admin' }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

export const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);

  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');
  if (!admin || !(await admin.comparePassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password.');
  }

  const token = signToken(admin._id);

  res.status(200).json({
    success: true,
    token,
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
});

export const getCurrentAdmin = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
    },
  });
});
