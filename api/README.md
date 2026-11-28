# LECTORCSV API

Base de Node.js, Express y TypeScript para aprender a construir un lector de CSV.
Requiere Node.js 24 o superior. Ejecuta los comandos desde la carpeta `api`.

## Desarrollo

```powershell
npm.cmd install
npm.cmd run dev
```

La base de Express está en `src/app.ts` y el arranque en `src/server.ts`.
El puerto predeterminado es `3000`, configurable en `.env`.
Las rutas iniciales son `GET /` y `GET /health`.

## Esqueleto del lector CSV

Estos archivos están vacíos para que los implementes paso a paso:

- `src/routes/csv.routes.ts`
- `src/controllers/csv.controller.ts`
- `src/services/csv.service.ts`
- `src/middlewares/upload.middleware.ts`
- `src/types/csv.types.ts`
- `src/errors/http-error.ts`

Multer, csv-parse y sus tipos ya están instalados como herramientas para el lector.

## Verificación y compilación

```powershell
npm.cmd run check
npm.cmd run build
```

`check` revisa los tipos y `build` compila el código a `dist/`.
Para ejecutar la compilación, usa `npm.cmd start`.
