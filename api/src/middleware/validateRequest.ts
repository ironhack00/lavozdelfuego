import { AnyZodObject, ZodError } from 'zod';
import { NextFunction, Request, Response } from 'express';

// Validates request body against a Zod schema
export function validateBody(schema: AnyZodObject) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (e) {
      if (e instanceof ZodError) {
        return next({ status: 400, message: 'Validation failed', data: e.issues });
      }
      next(e);
    }
  };
}
