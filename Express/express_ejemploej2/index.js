const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//importar moudlos de routas

const reqroutes = requiere("./routes.req");

//momntamso un mapeo

app.use("/req", (reqroutes));

app.get("/req", (req, res) => {
    console.log("Recibí query:", req.query);
    res.json({ status: "ok" }); // Comillas añadidas
});

app.post("/order", (req, res) => {
    console.log("Recibí body:", req.body);
    res.json({ status: "ok" }); // Comillas añadidas
});

app.get("/map",(req,res)=>{
    console.log("mapa enviado",req.query);
    res.json({messege:"esto es un amnejse"});
});

app.post("/login",(req,res)=>{
//extraemos los datso que osn enviados en la petivion
    const{username}=req.body;
    //compruebo lo que he recicbido
    console.log("datso recibidos");

    if(username == null){
        res.status(400);
        res.json({mensaje: "usuario incorrecto"});
    }else{
        res.status(200);
        res.json({mensaje: "usuario correcto"});
    }
})

//esto podia ser una ruta paara capturar datos de pedidos d ediferentes regiones

app.post("/1.0/post/order", (req, res) => {
    // 1. Usar req.body (no res.body)
    const { id, unidades, total } = req.body; 
    
    console.log("Pedido recibido:", req.body);

    // 2. Usar comas dentro del JSON y enviar la respuesta
    res.status(200).json({
        status: "OK",
        mensaje: "pedido procesado"
    });
});


app.listen(3000, () => {
    console.log("Servidor escuchando en el puerto 3000");
});
