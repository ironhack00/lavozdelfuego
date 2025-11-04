import express, { Application } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import etiquetasRouter from './routes/etiquetas.routes';
import articulosRouter from './routes/articulos.routes';
import { errorHandler } from './middleware/errorHandler';
import { responseFormatter } from './middleware/responseFormatter';

// Express application factory
export function createApp(): Application {
  const app = express();

  // Security headers
  app.use(helmet());

  // CORS configuration (adjust origin for your frontend hostname/port)
  app.use(
    cors({
      origin: [/^http:\/\/localhost:\d+$/, /^http:\/\/127\.0\.0\.1:\d+$/],
      credentials: true
    })
  );

  // JSON body parser
  app.use(express.json());

  // Response formatter
  app.use(responseFormatter);

  // Health check
  app.get('/health', (_req, res) => {
    res.success({ status: 'ok' }, 'Health check');
  });

  // Feature routes
  app.use('/etiquetas', etiquetasRouter);
  app.use('/articulos', articulosRouter);

  // Centralized error handler
  app.use(errorHandler);

  return app;
}
