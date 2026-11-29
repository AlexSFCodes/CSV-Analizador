import { extname } from 'node:path';
import type { RequestHandler } from 'express';
import multer from 'multer';

const receiveFile = multer({
    // Conserva el archivo en memoria; su contenido queda en req.file.buffer.
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024, // Tamaño máximo: 5 MB.
        files: 1,
        fields: 0, // Este formulario solo recibe el archivo.
    },
    fileFilter: (_req, file, callback) => {
        if (extname(file.originalname).toLowerCase() !== '.csv') {
            callback(new Error('El archivo debe tener extensión .csv.'));
            return;
        }

        callback(null, true);
    },
}).single('file'); // Nombre del campo que debe enviar el formulario.

export const uploadCsv: RequestHandler = (req, res, next) => {
    receiveFile(req, res, (error: unknown) => {
        if (error instanceof multer.MulterError) {
            const tooLarge = error.code === 'LIMIT_FILE_SIZE';

            res.status(tooLarge ? 413 : 400).json({
                error: tooLarge
                    ? 'El archivo CSV no puede superar los 5 MB.'
                    : 'Envía un único archivo CSV en el campo file.',
            });
            return;
        }

        if (error) {
            res.status(400).json({
                error: error instanceof Error ? error.message : 'No se pudo recibir el archivo CSV.',
            });
            return;
        }

        if (!req.file) {
            res.status(400).json({ error: 'Debes enviar un archivo CSV en el campo file.' });
            return;
        }

        // El archivo está disponible: continúa hacia el controlador.
        next();
    });
};
