// ============================================================
// RUTAS DE PEDIDOS
// ============================================================

const express = require('express');

const router = express.Router();


const {

    crearPedido,

    obtenerPedidos,

    obtenerPedido,

    actualizarPedido,

    eliminarPedido

} = require('../controllers/pedidoController');


// Crear pedido
router.post('/', crearPedido);


// Listar pedidos
router.get('/', obtenerPedidos);


// Consultar pedido
router.get('/:id', obtenerPedido);


// Actualizar pedido
router.put('/:id', actualizarPedido);


// Eliminar pedido
router.delete('/:id', eliminarPedido);


module.exports = router;