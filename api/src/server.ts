import app from './app.ts';

const port = Number(process.env.PORT ?? 3000);

const server = app.listen(port, () => {
  const address = server.address();

  if (address && typeof address !== 'string') {
    console.log(`Servidor disponible en http://localhost:${address.port}`);
  }
});

server.on('error', (error) => {
  console.error('No se pudo iniciar el servidor:', error.message);
  process.exit(1);
});
