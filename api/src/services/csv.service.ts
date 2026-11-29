import { parse } from 'csv-parse/sync';
import type { CsvRowError, CsvRow, CsvReadResult } from '../types/csv.types.js';
// Convierte el texto CSV en filas cuyos valores siguen siendo texto.
export function parseCsv(content: string): Record<string, string>[] {
    const rows = parse<Record<string, string>>(content, {
        columns: true, // Usa la primera fila como nombres de las propiedades.
        skip_empty_lines: true, // Omite las líneas vacías.
        trim: true, // Recorta espacios externos de valores sin comillas.
        bom: true, // Ignora la marca invisible que traen algunos archivos UTF-8.
    });
    return rows;
}

export function validateCsvRows(row: Record<string, string>, rowNumber: number): CsvRowError[] {
    const errors: CsvRowError[] = [];
    if (!row['nombre'] || row['nombre'].trim() === '') {
        errors.push({
            row,
            rowNumber,
            error: 'Falta el campo "Nombre" o está vacío.',
        });
    }
    if (!row['email'] || row['email'].trim() === '') {
        errors.push({
            row,
            rowNumber,
            error: 'Falta el campo "Email" o está vacío.',
        });
    }
    if (!row['ciudad'] || row['ciudad'].trim() === '') {
        errors.push({
            row,
            rowNumber,
            error: 'Falta el campo "Ciudad" o está vacío.',
        });
    }
    const edad = row['edad'];

    if (!edad || edad.trim() === '' || !Number.isFinite(Number(edad))) {
        errors.push({
            row,
            rowNumber,
           error: 'Falta el campo "Edad", está vacío o no es un número finito.',
        });
    }
    const id = row['id'];
    if (!id || id.trim() === '' || !Number.isInteger(Number(id))) {
        errors.push({
            row,
            rowNumber,
            error: 'Falta el campo "ID", está vacío o no es un número entero.',
        });
    }

    if (row['extra'] === 'dato_invalido') {
        errors.push({
            row,
            rowNumber,
            error: 'El campo "extra" contiene el valor "dato_invalido"',
        });
    }
    return errors;
}

export function processCsv (content: string): CsvReadResult {
    const rows = parseCsv(content);
    const allErrors: CsvRowError[] = [];
    const validRows: CsvRow[] = [];
    rows.forEach((row, index) => {
        const rowNumber = index + 2;
        const errors = validateCsvRows(row, rowNumber);
        if (errors.length === 0) {
            validRows.push(convertToCsvRow(row));
        } else {
            allErrors.push(...errors);
        }
    });
    const Result: CsvReadResult = {
        totalRows: rows.length,
        totalColumns: rows.length > 0 ? Object.keys(rows[0]).length : 0,
        rows: validRows,
        errors: allErrors,
    }

    return Result;
}

export function convertToCsvRow(row: Record<string, string>): CsvRow {
    const id = Number(row['id']);
    const nombre = row['nombre'];
    const email = row['email'];
    const ciudad = row['ciudad'];
    const edad = Number(row['edad']);
    const extra = row['extra'] || null;
    const resultado: CsvRow = {
        id,
        nombre,
        email,
        ciudad,
        edad,
        extra,
    };
    return resultado;
}