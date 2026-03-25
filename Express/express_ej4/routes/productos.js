const express = require('express');
const router = express.Router(); // Usamos 'router' para todo el archivo

let productos = []; // El array donde guardaremos los datos

// GET: Listar
router.get("/", (req, res) => {
    res.json({
        status: "OK",
        pagina: "Productos", // Cambiado de Home a Productos
        metodo: "GET",
        datos: productos
    });
});

// POST: Crear
router.post("/", (req, res) => {
    const nuevo = req.body;
    nuevo.id = Date.now(); // ¡Importante los paréntesis ()!
    productos.push(nuevo);
    res.json({ 
        status: "OK", 
        pagina: "Productos", 
        metodo: "POST", 
        productoGuardado: nuevo 
    });
});

// PUT: Actualizar
router.put('/:id', (req, res) => {
    const idABuscar = Number(req.params.id);
    let encontrado = false;

    // 1. Recorremos toda la lista de productos
    for (let i = 0; i < productos.length; i++) {
        
        // 2. Si el ID del producto coincide con el de la URL...
        if (productos[i].id === idABuscar) {
            
            // 3. Actualizamos el producto con los datos que vienen en req.body
            // (Mantenemos el ID original por seguridad)
            productos[i] = { ...req.body, id: idABuscar };
            
            encontrado = true;
            break; // Ya lo encontramos, no hace falta seguir el bucle
        }
    }

    // 4. Respondemos según el resultado
    if (encontrado) {
        res.json({ mensaje: "Actualizado correctamente" });
    } else {
        res.status(404).json({ mensaje: "Producto no encontrado" });
    }
});
 
// DELETE: Borrar
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    productos = productos.filter(p => p.id !== id);
    res.json({
        status: "OK", 
        pagina: "Productos", 
        metodo: "DELETE" });
});

module.exports = router; // Exportamos la variable que definimos arriba
