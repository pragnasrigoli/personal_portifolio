import dotenv from 'dotenv';

dotenv.config();

const parseOrigins = (raw) => {
  if (!raw) return ['http://localhost:5173', 'http://127.0.0.1:5173'];
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  mongodbUri: process.env.MONGODB_URI || '',
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  corsOrigins: parseOrigins(process.env.CORS_ORIGINS),
  adminEmail: process.env.ADMIN_EMAIL || '',
  adminPassword: process.env.ADMIN_PASSWORD || '',
  adminName: process.env.ADMIN_NAME || 'Portfolio Admin',
};

export const validateRuntimeEnv = () => {
  const missing = [];
  if (!env.mongodbUri) missing.push('MONGODB_URI');
  if (!env.jwtSecret || env.jwtSecret.length < 16) {
    missing.push('JWT_SECRET (at least 16 characters)');
  }
  if (missing.length > 0) {
    throw new Error(`Missing or invalid required environment variables: ${missing.join(', ')}`);
  }
};
