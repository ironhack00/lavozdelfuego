import { NextFunction, Request, Response } from 'express';

interface KnownError {
  status?: number;
  message: string;
  data?: unknown;
}

// Basic error envelope to avoid leaking internals
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  const known = (err && typeof err === 'object') ? (err as KnownError) : undefined;
  const status = known?.status ?? 500;
  const message = known?.message ?? 'Internal Server Error';
  const data = known?.data ?? null;

  if (process.env.NODE_ENV !== 'production') {
    console.error('[ERROR]', err);
  }

  return res.status(status).json({ success: false, data, message });
}
