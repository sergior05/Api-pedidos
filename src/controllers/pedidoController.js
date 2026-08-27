// ============================================================
// CONTROLADOR DE PEDIDOS
//
// Antes de crear un pedido:
//
// 1. Consulta API Clientes
// 2. Consulta API Platos
// 3. Si ambos existen, crea el pedido
// ============================================================

const Pedido = require('../models/Pedido');


// ------------------------------------------------------------
// CREAR PEDIDO
// POST /pedidos
// ------------------------------------------------------------

const crearPedido = async (req, res) => {

    try {

        const {
            clienteId,
            platoId,
            cantidad
        } = req.body;


        // ----------------------------------------------------
        // VALIDAR DATOS
        // ----------------------------------------------------

        if (
            clienteId === undefined ||
            platoId === undefined ||
            cantidad === undefined
        ) {

            return res.status(400).json({

                error:
                    'Los campos clienteId, platoId y cantidad son obligatorios.'

            });

        }


        if (Number(cantidad) <= 0) {

            return res.status(400).json({

                error:
                    'La cantidad debe ser mayor que 0.'

            });

        }


        // ----------------------------------------------------
        // VALIDAR CLIENTE
        // ----------------------------------------------------

        const respuestaCliente = await fetch(
            `${process.env.API_CLIENTES_URL}/clientes/${clienteId}`
        );


        if (!respuestaCliente.ok) {

            if (respuestaCliente.status === 404) {

                return res.status(400).json({

                    error:
                        `El cliente con id ${clienteId} no existe.`

                });

            }

            return res.status(502).json({

                error:
                    'No fue posible consultar la API de Clientes.'

            });

        }


        // ----------------------------------------------------
        // VALIDAR PLATO
        // ----------------------------------------------------

        const respuestaPlato = await fetch(
            `${process.env.API_PLATOS_URL}/platos/${platoId}`
        );


        if (!respuestaPlato.ok) {

            if (respuestaPlato.status === 404) {

                return res.status(400).json({

                    error:
                        `El plato con id ${platoId} no existe.`

                });

            }

            return res.status(502).json({

                error:
                    'No fue posible consultar la API de Platos.'

            });

        }


        // ----------------------------------------------------
        // AMBOS EXISTEN
        // ----------------------------------------------------

        const nuevoPedido = await Pedido.create({

            clienteId,
            platoId,
            cantidad,

            fechaPedido: new Date(),

            estado: 'pendiente'

        });


        // ----------------------------------------------------
        // RESPUESTA
        // ----------------------------------------------------

        res.status(201).json({

            mensaje:
                'Pedido creado correctamente.',

            pedido:
                nuevoPedido

        });


    } catch (error) {

        console.error(
            'Error creando pedido:',
            error
        );


        res.status(500).json({

            error:
                'Error al crear el pedido.'

        });

    }

};



// ------------------------------------------------------------
// LISTAR PEDIDOS
// GET /pedidos
// ------------------------------------------------------------

const obtenerPedidos = async (req, res) => {

    try {

        const pedidos = await Pedido.findAll({

            order: [
                ['id', 'ASC']
            ]

        });


        res.status(200).json(pedidos);


    } catch (error) {

        console.error(
            'Error obteniendo pedidos:',
            error
        );


        res.status(500).json({

            error:
                'Error al obtener los pedidos.'

        });

    }

};



// ------------------------------------------------------------
// OBTENER PEDIDO POR ID
// GET /pedidos/:id
// ------------------------------------------------------------

const obtenerPedido = async (req, res) => {

    try {

        const { id } = req.params;


        const pedido = await Pedido.findByPk(id);


        if (!pedido) {

            return res.status(404).json({

                error:
                    `No existe un pedido con id ${id}.`

            });

        }


        res.status(200).json(pedido);


    } catch (error) {

        console.error(
            'Error obteniendo pedido:',
            error
        );


        res.status(500).json({

            error:
                'Error al obtener el pedido.'

        });

    }

};



// ------------------------------------------------------------
// ACTUALIZAR PEDIDO
// PUT /pedidos/:id
// ------------------------------------------------------------

const actualizarPedido = async (req, res) => {

    try {

        const { id } = req.params;


        const pedido = await Pedido.findByPk(id);


        if (!pedido) {

            return res.status(404).json({

                error:
                    `No existe un pedido con id ${id}.`

            });

        }


        await pedido.update(req.body);


        res.status(200).json(pedido);


    } catch (error) {

        console.error(
            'Error actualizando pedido:',
            error
        );


        res.status(500).json({

            error:
                'Error al actualizar el pedido.'

        });

    }

};



// ------------------------------------------------------------
// ELIMINAR PEDIDO
// DELETE /pedidos/:id
// ------------------------------------------------------------

const eliminarPedido = async (req, res) => {

    try {

        const { id } = req.params;


        const pedido = await Pedido.findByPk(id);


        if (!pedido) {

            return res.status(404).json({

                error:
                    `No existe un pedido con id ${id}.`

            });

        }


        await pedido.destroy();


        res.status(200).json({

            mensaje:
                'Pedido eliminado correctamente.'

        });


    } catch (error) {

        console.error(
            'Error eliminando pedido:',
            error
        );


        res.status(500).json({

            error:
                'Error al eliminar el pedido.'

        });

    }

};


module.exports = {

    crearPedido,

    obtenerPedidos,

    obtenerPedido,

    actualizarPedido,

    eliminarPedido

};