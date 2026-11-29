# Consulta de clientes

Aplicación web para cargar un CSV, consultar los clientes válidos y revisar las filas con errores. El frontend usa React, Vite y TypeScript. El backend usa Node.js, Express y TypeScript.

## Ejecutar la demo

Necesitas **Node.js 24 o superior** y npm. Abre dos terminales en la raíz del repositorio.

**Terminal 1 · API**

```powershell
cd api
npm.cmd ci
npm.cmd run dev
```

**Terminal 2 · Web**

```powershell
cd web
npm.cmd ci
npm.cmd run dev
```

Abre [http://localhost:5173](http://localhost:5173). Vite reenvía las peticiones a la API, que usa el puerto 3000. En macOS, Linux o CMD puedes usar `npm` en lugar de `npm.cmd`.

Para servir la interfaz y la API en [http://localhost:3000](http://localhost:3000), ejecuta `npm.cmd run build` en `web` y deja la API encendida.

## Cargar y consultar clientes

1. Pulsa **Subir archivo** o arrastra un CSV al área de carga.
2. En **Clientes** verás las filas válidas en el mismo orden del archivo. La **Búsqueda general** permite buscar entre los datos del cliente, incluido su ID o ciudad.
3. En **Buscar por**, elige **Edad: menor a mayor** para ordenar toda la lista. Deja el campo vacío para ver todas las edades o escribe un número para filtrar por edad exacta. Volver a **Búsqueda general** recupera el orden del CSV.
4. En **Errores** puedes revisar el número de fila, el problema y los valores originales.

Los resultados se paginan de 12 en 12 y permanecen en pantalla hasta que cargues otro archivo o recargues la página.

## Formato del CSV

Usa un archivo `.csv` de hasta 5 MB, codificado en UTF-8 y separado por comas. La primera fila contiene los encabezados.

```csv
id,nombre,email,ciudad,edad,extra
1001,Lucía Torres,lucia@example.com,Loja,41,
1002,Diego Ruiz,diego@example.com,Quito,22,
1003,,cliente@example.com,Cuenca,35,
```

Este ejemplo devuelve dos clientes válidos y un error por nombre vacío en la fila 4. Al ordenar por edad, Diego aparece primero. También puedes probar el [CSV de ejemplo del repositorio](api/src/EXAMPLE/clientes.csv).

La API exige nombre, correo y ciudad, un ID entero y una edad numérica finita. Dejar `extra` vacío está permitido. El valor `dato_invalido` en esa columna genera un error.

## API y código fuente

| Ruta | Función |
| --- | --- |
| `GET /health` | Comprueba que Express responde. |
| `POST /api/csv` | Recibe un archivo en el campo `file` de un formulario `multipart/form-data` y devuelve los totales, las filas válidas y los errores. |

```powershell
curl.exe -F "file=@api/src/EXAMPLE/clientes.csv" http://localhost:3000/api/csv
```

- [`api/`](api/README.md) recibe y valida el archivo, convierte las filas y devuelve JSON.
- [`web/`](web/README.md) presenta las tablas y realiza la búsqueda, el ordenamiento y la paginación.

Ejecuta `npm.cmd run check` en cada carpeta para verificar los tipos o `npm.cmd run build` para compilar. El frontend también dispone de `npm.cmd run lint`.

## Capturas de la aplicación

**Carga del CSV y resumen**

![Resumen con filas leídas, clientes válidos y filas con errores](docs/capturas/carga-csv.png)

**Detalle de errores**

![Tabla con el número de fila y el problema encontrado en el CSV](docs/capturas/errores-csv.png)

**Búsqueda por ciudad**

![Resultados de la búsqueda general con Quito como término](docs/capturas/busqueda-ciudad.png)
