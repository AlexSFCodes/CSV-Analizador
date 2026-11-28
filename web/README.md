# LECTORCSV Web

Frontend con React, Vite y TypeScript. Ejecuta los comandos desde la carpeta `web`.

## Instalación

```powershell
npm.cmd install
```

## Desarrollo

```powershell
npm.cmd run dev
```

Vite muestra la URL al arrancar, normalmente http://localhost:5173.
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
