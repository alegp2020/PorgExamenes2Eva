const express = require('express');
const homeRoutes = express.Router(); // Usaremos este nombre siempre

// GET: /
homeRoutes.get("/", (req, res) => {
    console.log(req.query);
    res.json({
        status: "OK",
        pagina: "Home",
        metodo: "GET"
    });
});

// POST: /
homeRoutes.post("/", (req, res) => {
    console.log(req.body);
    res.json({
        status: "OK",
        pagina: "Home",
        metodo: "POST"
    });
});

// Exportar el router correctamente
module.exports = homeRoutes;
