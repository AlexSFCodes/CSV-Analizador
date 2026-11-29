import express from 'express';
import type { ErrorRequestHandler } from 'express';
import { fileURLToPath } from 'node:url';
import csvRouter from './routes/csv.routes.ts';

interface HttpError extends Error {
  status?: number;
}

const app = express();

app.disable('x-powered-by');
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/csv', csvRouter);

// Sirve el frontend compilado desde la misma dirección que la API.
const webDirectory = fileURLToPath(new URL('../../web/dist/', import.meta.url));
app.use(express.static(webDirectory));

app.get('/', (_req, res) => {
  res.json({ message: 'API de LECTORCSV funcionando. Compila web para abrir la interfaz.' });
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

const errorHandler: ErrorRequestHandler = (error: HttpError, _req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const status = error.status || 500;

  if (status >= 500) {
    console.error(error);
  }

  res.status(status).json({
    error: status >= 500 ? 'Error interno del servidor' : error.message,
  });
};

app.use(errorHandler);

export default app;
