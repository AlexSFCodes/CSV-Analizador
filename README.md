# Consulta de clientes

Aplicación para cargar clientes desde un CSV, consultar sus datos y revisar los
errores de cada registro. El proyecto contiene dos aplicaciones:

- `api/`: backend con Node.js, Express y TypeScript.
- `web/`: frontend con React, Vite y TypeScript.

## Backend

Desde la carpeta del proyecto, en PowerShell:

```powershell
cd api
npm.cmd run dev
```

Disponible en http://localhost:3000. La API recibe archivos en `POST /api/csv`
y expone su estado en `GET /health`.

Para servir también la interfaz desde esa misma dirección, compila primero el
frontend con `npm.cmd install` y `npm.cmd run build` dentro de `web`. Express
sirve automáticamente los archivos de `web/dist`.

La carga acepta un único archivo `.csv` de hasta 5 MB, en el campo `file` de un
formulario `multipart/form-data`. Más detalles en [api/README.md](api/README.md).

## Frontend

En otra terminal, desde la carpeta del proyecto:

```powershell
cd web
npm.cmd run dev
```

Vite muestra la URL local al arrancar, normalmente http://localhost:5173. Mantén
la API encendida en el puerto 3000: Vite redirige `/api` hacia el backend.

La pantalla permite seleccionar o arrastrar un CSV, consultar clientes válidos,
buscar por sus datos y revisar los errores y valores originales de cada fila.
Los clientes se ordenan por edad, de menor a mayor, antes de paginar las tablas
en grupos de 12 registros. La carga se procesa en memoria
y los resultados permanecen en la pantalla hasta otra carga o una recarga de página.

## Formato del CSV

Usa UTF-8, comas como separador y estos encabezados:

```csv
id,nombre,email,ciudad,edad,extra
1983,Luis Martínez,luis@correo.com,Guayaquil,34,
1960,,maria@email.com,Loja,45,
```

Las validaciones actuales exigen nombre, email y ciudad; un ID entero y una edad
numérica finita. El valor `dato_invalido` en `extra` se registra como error. Las
filas que pasan se convierten a los tipos de `CsvRow`; las demás conservan sus
datos originales en los errores. Un archivo sin registros devuelve contadores cero.

## Instalación y comprobaciones

Ejecuta `npm.cmd install` dentro de cada aplicación si necesitas reinstalar sus
dependencias. Cada carpeta tiene su propio `package.json` y `package-lock.json`.

- En ambas aplicaciones: `npm.cmd run check` verifica los tipos de TypeScript.
- En `api`: `npm.cmd run build` compila a `api/dist`; después, `npm.cmd start`
  ejecuta el backend compilado.
- En `web`: `npm.cmd run lint` revisa el código y `npm.cmd run build` verifica los
  tipos y genera la compilación de producción en `web/dist`.
