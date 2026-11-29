# Consulta de clientes · API

API con Node.js, Express y TypeScript para leer y validar registros de clientes.
Requiere Node.js 24 o superior. Ejecuta los comandos desde la carpeta `api`.

## Desarrollo

```powershell
npm.cmd install
npm.cmd run dev
```

La base de Express está en `src/app.ts` y el arranque en `src/server.ts`.
El puerto predeterminado es `3000`, configurable en `.env`.
El estado del servidor está en `GET /health`. `GET /` sirve el frontend cuando
existe `web/dist`; si todavía no se compiló, muestra un mensaje de la API.

## Cargar un archivo

`POST /api/csv` recibe un formulario `multipart/form-data` con un archivo en el
campo `file`. Acepta extensión `.csv` y un máximo de 5 MB. Por ejemplo, desde
una terminal con el archivo `clientes.csv` en el directorio actual:

```powershell
curl.exe -F "file=@clientes.csv" http://localhost:3000/api/csv
```

El controlador convierte el archivo a texto UTF-8 y llama a `processCsv`.
La respuesta contiene `totalRows`, `totalColumns`, `rows` (clientes válidos) y
`errors` (problemas con la fila original, su número y el mensaje).
Una fila puede tener varios errores. El resumen del frontend cuenta las filas
con problemas sin duplicarlas.

Las filas con errores de datos se devuelven en el resultado con HTTP 200. Una
petición de subida incorrecta o un CSV de formato inválido devuelve HTTP 400;
un archivo que supera 5 MB devuelve HTTP 413.

## Estructura

- `src/routes/csv.routes.ts`
- `src/controllers/csv.controller.ts`
- `src/services/csv.service.ts`
- `src/middlewares/upload.middleware.ts`
- `src/types/csv.types.ts`

El middleware usa Multer para recibir el archivo. El servicio usa csv-parse para
leer los encabezados y valores, valida cada registro y convierte las filas válidas.

## Verificación y compilación

```powershell
npm.cmd run check
npm.cmd run build
```

`check` revisa los tipos y `build` compila el código a `dist/`.
Para ejecutar la compilación, usa `npm.cmd start`.
