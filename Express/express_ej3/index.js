const express = require('express');
const app = express();


app.use(express.json());

let productos = [
    { nombre: 'taza de Star Wars', precio: 300 },
    { nombre: 'FIFA 22 PS4', precio: 1000 },
    { nombre: 'Camiseta superheore', precio: 100 },
    { nombre: 'Bincha de Piñon fijo', precio: 200 },
    { nombre: 'Grande de Muzza', precio: 120 },
    { nombre: 'Botella de Fernet por 1 litro', precio: 220 }
];

app.get("/api/products", (req, res) => {
    const { precioMax } = req.query;
    
    // Si el usuario envía ?precioMax=... filtramos la lista
    let resultado = []; // Creamos una lista vacía para guardar los que cumplan la condición

    if (precioMax) {
        // Recorremos la lista de productos uno por uno con un bucle normal
        for (let i = 0; i < productos.length; i++) {
            // Si el precio del producto actual es menor o igual al máximo
            if (productos[i].precio <= Number(precioMax)) {
                resultado.push(productos[i]); // Lo agregamos a nuestra lista de resultados
            }
        }
    } else {
        // Si no enviaron filtro, el resultado son todos los productos
        resultado = productos;
    }


    res.json({
        descripcion: 'Productos',
        items: resultado
    });
});

// Ejercicio 3.2: POST para agregar productos
app.post("/api/products", (req, res) => {
    const nuevoProducto = req.body; 
    
    productos.push(nuevoProducto);

    res.json({
        mensaje: "Producto agregado correctamente",
        producto: nuevoProducto
    });
});

app.listen(3000, () => {
  console.log(`Servidor escuchando en http://localhost:3000`);
});