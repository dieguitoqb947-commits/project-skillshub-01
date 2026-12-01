import type { NextFunction, Request, Response } from 'express';
import { ERROR_MESSAGES, LIMITS } from '../utils/constants.js';

type RequestBody = Record<string, unknown>;

type Rule = {
  check: (body: RequestBody) => boolean;
  message: string;
};

function isNonEmptyString(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

function isPositiveNumber(value: unknown): boolean {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

export const signupSchema: Rule[] = [
  {
    check: (body) =>
      isNonEmptyString(body.name) &&
      isNonEmptyString(body.email) &&
      isNonEmptyString(body.password),
    message: ERROR_MESSAGES.requiredFields,
  },
  {
    check: (body) =>
      typeof body.password === 'string' &&
      body.password.length >= LIMITS.passwordMinLength,
    message: ERROR_MESSAGES.passwordMinLength,
  },
];

export const signinSchema: Rule[] = [
  {
    check: (body) => isNonEmptyString(body.email) && isNonEmptyString(body.password),
    message: ERROR_MESSAGES.loginRequired,
  },
];

export const createOfferSchema: Rule[] = [
  {
    check: (body) =>
      isNonEmptyString(body.talentId) &&
      isNonEmptyString(body.talentName) &&
      isPositiveNumber(body.offeredAmountUsd) &&
      isPositiveNumber(body.floorUsd),
    message: ERROR_MESSAGES.offerDataMissing,
  },
  {
    check: (body) =>
      typeof body.offeredAmountUsd === 'number' &&
      typeof body.floorUsd === 'number' &&
      body.offeredAmountUsd > body.floorUsd,
    message: ERROR_MESSAGES.offerMustExceedFloor,
  },
];

export function validate(schema: Rule[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const body =
      req.body && typeof req.body === 'object' ? (req.body as RequestBody) : {};
    const failed = schema.find((rule) => !rule.check(body));

    if (failed) {
      res.status(400).json({ message: failed.message });
      return;
    }

    next();
  };
}
