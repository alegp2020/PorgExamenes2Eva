const express = require('express');
const app = express();

//raiz del sitio
app.get('/', (req, res,next) => {
    res.send('Bienvenido al sitio');
    next();
});

//PRODUCTOS

//raiz productos

app.get("/productos",(req,res,next)=>{
    res.send("Listado de productos");
    next();
})

//POST EN PRODUCTOS

app.post("/productos",(req,res,next)=>{
    res.send("Crear producto");
    next();
})
//PUT EN PRODUCTOS
app.put("/productos",(req,res,next)=>{
    res.send("Actualizar un producto");
    next();
})

app.delete('/productos', (req, res,next) => {
  res.send("Borrar un producto");
  next();
})

//USUARIOS
app.get('/usuarios', (req, res,next) => {
  res.send("Listado de usuarios");
  next();
});

app.post('/usuarios', (req, res,next) => {
  res.send("Crear un usuario");
  next();
});

app.put('/usuarios', (req, res,next) => {
  res.send("Actualizar un usuario");
  next();
});

app.delete('/usuarios', (req, res,next) => {
  res.send("Borrar un usuario");
  next();
});

app.all('/secret', (req, res) => {
  res.send("Accessing the secret section ...");
  
});

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});