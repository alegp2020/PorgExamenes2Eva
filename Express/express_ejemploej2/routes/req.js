const express =require("express");

const router = express.router();

// ya nos es app si no que es router 
router.get("/req", (req, res) => {
    console.log("Recibí query:", req.query);
    res.json({ status: "ok" }); // Comillas añadidas
});

module.exports=router;