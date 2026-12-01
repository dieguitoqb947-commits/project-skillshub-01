import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { NextFunction, Request, Response } from 'express';
import winston from 'winston';


const logsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const requestLogger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [new winston.transports.File({ filename: path.join(logsDir, 'request.log') })],
});
export const errorLogger = winston.createLogger({
  level: 'error',
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [new winston.transports.File({ filename: path.join(logsDir, 'error.log') })],
});
export const logRequest = (req: Request, res: Response, next: NextFunction): void => {
  res.on('finish', () => {
    requestLogger.info({
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
    });
  });
  next();
};