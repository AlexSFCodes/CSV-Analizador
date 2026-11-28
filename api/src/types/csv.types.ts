export interface CsvRow {
    id: number;
    nombre: string;
    email: string;
    ciudad: string;
    edad: number;
    extra: string | null;
}

export interface CsvReadResult {
    totalRows: number;
    totalColumns: number;
    rows: CsvRow[];
    errors: CsvRowError[];
}

export interface CsvRowError {
    row: Record<string, string>;
    rowNumber: number;
    error: string;
}