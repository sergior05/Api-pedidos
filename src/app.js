// ============================================================
// CONFIGURACIÓN PRINCIPAL DE EXPRESS
// ============================================================

const express = require('express');

const app = express();


app.use(express.json());


// ------------------------------------------------------------
// RUTA PRINCIPAL
// ------------------------------------------------------------

app.get('/', (req, res) => {

    res.json({

        mensaje:
            'API Pedidos funcionando correctamente.'

    });

});


// ------------------------------------------------------------
// RUTAS
// ------------------------------------------------------------

const pedidoRoutes =
    require('./routes/pedidoRoutes');


app.use('/pedidos', pedidoRoutes);


module.exports = app;