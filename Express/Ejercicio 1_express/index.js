import express from 'express'

const app = express()

// app.get('/', (req, res) => {
//   res.send('Ejecutando código desde mi primer script!!!')
//   console.log('Ejecutando código desde mi primer script!!!')
// })

// app.all("/usuarios", (req,res,next) =>{
//   res.send(req.method);
// })

// app.all("usuarios",(req,res,next)=>{
//   console.log("estoy en usuarios");
//   res.send(req.method);
//   next();
// })

// Middleware 1
app.use((req, res, next) => {
  console.log("Acabó de empezar a ejecutar");
  next();
});

// Middleware 2
app.use((req, res, next) => {
  console.log("Verificamos usuarios");
  next();
});

// Ruta final
app.get("/", (req, res) => { 
  res.send("Hola mundo");
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});