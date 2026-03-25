const express = require('express');
const app = express();


app.use(express.json());

//cargar archivos JSON

const datos = require('./carta.json');

// GET -> /carta
// Obtener toda la carta
app.get('/carta', (req, res) => {
    res.json(datos);
});

// POST -> /carta
// Añadir nuevo plato
app.post('/carta', (req, res) => {

    const nuevoPlato = {
        id: datos.length + 1,
        nombre: req.body.nombre,
        precio: req.body.precio
    };

    datos.push(nuevoPlato);

    res.json(datos);
});

// PUT -> /carta/id
// Actualizar plato
app.put('/carta/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const plato = datos.find(p => p.id === id);

    if (!plato) {
        return res.status(404).json({ mensaje: "Plato no encontrado" });
    }

    plato.nombre = req.body.nombre || pelicula.nombre;

    res.json(datos);
});

// DELETE -> /plato/id
// Eliminar película

app.delete('/carta/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const index = datos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ mensaje: "Plato no encontrado" });
    }

    datos.splice(index, 1);

    res.json(datos);
});

// Servidor
app.listen(3000, () => {
    console.log("Servidor funcionando");
});