const express = require('express');
const app = express();

// Middleware para leer JSON
app.use(express.json());

// 1. Importar los archivos correctamente
const homeRoutes = require('./routes/home');
const productosRoutes = require('./routes/productos'); // Cambiado a su archivo real

// 2. Usar las rutas con sus prefijos correspondientes
app.use('/', homeRoutes); 
app.use('/productos', productosRoutes); // Cambiado el prefijo a /productos

// Puerto de escucha
app.listen(3000, () => {
    console.log("Servidor en puerto http://localhost:3000");
});
