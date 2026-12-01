import dotenv from 'dotenv';
import { ERROR_MESSAGES } from '../utils/constants.js';

dotenv.config();

const nodeEnv = process.env.NODE_ENV?.trim() || 'development';
const isProduction = nodeEnv === 'production';

const read = (name: string, fallback: string): string => {
  const value = process.env[name]?.trim();

  if (value) return value;

  if (!isProduction) return fallback;

  console.error(ERROR_MESSAGES.missingEnv(name));
  process.exit(1);
};

const port = Number(read('PORT', '3001'));

if (!Number.isInteger(port) || port <= 0) {
  console.error(ERROR_MESSAGES.invalidPort);
  process.exit(1);
}

export const env = {
  port,
  mongodbUri: read('MONGODB_URI', 'mongodb://127.0.0.1:27017/skills'),
  jwtSecret: read('JWT_SECRET', 'dev-secret'),
  clientOrigin: read('CLIENT_ORIGIN', 'http://localhost:5173'),
  nodeEnv,
};
