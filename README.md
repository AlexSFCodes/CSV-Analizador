# LECTORCSV

El proyecto contiene dos aplicaciones independientes:

- `api/`: backend con Node.js, Express y TypeScript.
- `web/`: frontend con React, Vite y TypeScript.

## Backend

Desde la carpeta del proyecto, en PowerShell:

```powershell
cd api
npm.cmd run dev
```

Disponible en http://localhost:3000. Rutas iniciales: `GET /` y `GET /health`.
Puedes agregar rutas en `api/src/app.ts`.

El lector CSV tiene sus carpetas y archivos vacíos para implementarlo paso a paso.
La estructura está descrita en [api/README.md](api/README.md).

## Frontend

En otra terminal, desde la carpeta del proyecto:

```powershell
cd web
npm.cmd run dev
```

Vite muestra la URL local al arrancar, normalmente http://localhost:5173.
El componente principal está en `web/src/App.tsx`.

## Instalación y comprobaciones

Ejecuta `npm.cmd install` dentro de cada aplicación si necesitas reinstalar sus
dependencias. Cada carpeta tiene su propio `package.json` y `package-lock.json`.

- En ambas aplicaciones: `npm.cmd run check` verifica los tipos de TypeScript.
- En `api`: `npm.cmd run build` compila a `api/dist`; después, `npm.cmd start`
  ejecuta el backend compilado.
- En `web`: `npm.cmd run lint` revisa el código y `npm.cmd run build` verifica los
  tipos y genera la compilación de producción en `web/dist`.
