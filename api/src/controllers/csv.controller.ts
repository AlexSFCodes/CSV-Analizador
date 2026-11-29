import type { RequestHandler } from 'express';
import { CsvError } from 'csv-parse/sync';
import { processCsv } from '../services/csv.service.ts';

export const readUploadedCsv: RequestHandler = (req, res, next) => {
    if (!req.file) {
        res.status(400).json({ error: 'Debes enviar un archivo CSV en el campo file.' });
        return;
    }

    try {
        // Multer entrega bytes; nuestro servicio recibe texto.
        const content = req.file.buffer.toString('utf8');
        const result = processCsv(content);

        res.json(result);
    } catch (error) {
        if (error instanceof CsvError) {
            res.status(400).json({
                error: 'El CSV tiene un formato inválido. Revisa las comillas y la cantidad de columnas.',
            });
            return;
        }

        next(error);
    }
};
