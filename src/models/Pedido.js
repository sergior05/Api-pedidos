// ============================================================
// MODELO PEDIDO
// ============================================================

const { DataTypes } = require('sequelize');

const sequelize = require('../config/database');


const Pedido = sequelize.define(
    'Pedido',
    {

        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },

        clienteId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        platoId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        cantidad: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        fechaPedido: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },

        estado: {
            type: DataTypes.STRING,
            defaultValue: 'pendiente'
        }

    },

    {
        tableName: 'pedidos',

        schema: process.env.DB_SCHEMA || 'pedido',

        timestamps: true
    }
);


module.exports = Pedido;