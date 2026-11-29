import { Router } from 'express';
import { readUploadedCsv } from '../controllers/csv.controller.ts';
import { uploadCsv } from '../middlewares/upload.middleware.ts';

const csvRouter = Router();

// Primero recibimos el archivo y después ejecutamos el controlador.
csvRouter.post('/', uploadCsv, readUploadedCsv);

export default csvRouter;
