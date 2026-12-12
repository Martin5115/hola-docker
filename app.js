const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Hola Mundo - Docker</title>
      <style>
        body { font-family: Arial, sans-serif; display: flex; justify-content: center;
               align-items: center; height: 100vh; margin: 0; background: #0db7ed; color: #fff; }
        h1 { font-size: 3rem; }
      </style>
    </head>
    <body>
      <div>
        <h1>¡Hola Mundo desde Docker! 🐳</h1>
        <p>Práctica de Entrega Continua - Martin Gomez</p>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
