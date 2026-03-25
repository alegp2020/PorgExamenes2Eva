const express = require("express"); // Importamos express
const app = express(); // Creamos la instancia de express para trabajar

// Definimos la ruta raíz ('/')
// req (request) -> Lo que el cliente pide
// res (response) -> Lo que el servidor responde
app.get('/', (req, res) => {
  // Cuando recibimos una petición GET a la raíz, respondemos con este mensaje
  res.send('Hello World');
});

// Configuramos el servidor para que escuche en el puerto 3000
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
