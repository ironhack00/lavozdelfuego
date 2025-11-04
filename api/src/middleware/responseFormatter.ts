import { Request, Response, NextFunction } from 'express';

export interface ApiSuccessBody<T = unknown> {
  success: true;
  data: T;
  message: string;
}

type SuccessFunction = <T = unknown>(data: T, message?: string, status?: number) => Response;

export function responseFormatter(_req: Request, res: Response, next: NextFunction) {
  const resWithSuccess = res as Response & { success: SuccessFunction };
  resWithSuccess.success = function success<T = unknown>(data: T, message = 'OK', status = 200) {
    const payload: ApiSuccessBody<T> = { success: true, data, message };
    return res.status(status).json(payload);
  };
  next();
}

declare module 'express-serve-static-core' {
  interface Response {
    success: SuccessFunction;
  }
}
