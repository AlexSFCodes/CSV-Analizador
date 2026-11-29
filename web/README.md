# Consulta de clientes · Web

Frontend con React, Vite y TypeScript. Ejecuta los comandos desde la carpeta `web`.

## Instalación

```powershell
npm.cmd install
```

## Desarrollo

```powershell
npm.cmd run dev
```

Vite muestra la URL al arrancar, normalmente http://localhost:5173. La API debe
estar encendida en http://localhost:3000: el proxy de Vite redirige `/api` a ella.
Edita `src/App.tsx` para modificar la página. El punto de entrada es `src/main.tsx`
y la configuración de Vite está en `vite.config.ts`.

## Comprobaciones y compilación

```powershell
npm.cmd run check
npm.cmd run lint
npm.cmd run build
```

`check` valida los tipos de la aplicación y la configuración de Vite. `build`
también valida los tipos antes de generar los archivos de producción en `dist/`.
Puedes revisar esa compilación con `npm.cmd run preview`.

## Abrir la aplicación desde Express

Después de `npm.cmd run build`, ejecuta `npm.cmd run dev` dentro de `api`.
Abre http://localhost:3000 para usar la interfaz y la API desde la misma dirección.
Para ejecutar el backend compilado, usa `npm.cmd run build` y `npm.cmd start`
dentro de `api`. El directorio `web/dist` debe estar disponible en ambos casos.

## Funcionalidad

- Selección o arrastre de un CSV de hasta 5 MB.
- Carga real mediante `POST /api/csv` y el campo `file`.
- Resumen de filas leídas, clientes válidos y filas con errores.
- Búsqueda por los datos del cliente y paginación de 12 resultados.
- Orden original del CSV al cargarlo y orden por edad al elegir **Edad: menor a mayor**.
- Vista de incidencias con el contenido original de cada fila.
- Mensajes de carga, archivos inválidos y problemas de conexión.

El cliente HTTP está en `src/services/csv.api.ts` y los tipos de la respuesta
están en `src/types/csv.ts`. Los resultados se mantienen en memoria en la pantalla.
