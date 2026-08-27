// ============================================================
// PUNTO DE ENTRADA DE API PEDIDOS
// ============================================================

require('dotenv').config();


const app = require('./src/app');

const sequelize =
    require('./src/config/database');


const PORT =
    process.env.PORT || 3002;



// ------------------------------------------------------------
// CONECTAR A POSTGRESQL
// ------------------------------------------------------------

sequelize.authenticate()

    .then(async () => {

        console.log(
            'Conexión a PostgreSQL exitosa.'
        );


        // Crear schema si no existe
        await sequelize.createSchema(

            process.env.DB_SCHEMA || 'pedido',

            {
                ifNotExists: true
            }

        );


        console.log(

            `Schema "${process.env.DB_SCHEMA || 'pedido'}" disponible.`

        );


        // Crear tabla
        await sequelize.sync({

            alter: true

        });


        console.log(
            'Tablas sincronizadas correctamente.'
        );


        // ----------------------------------------------------
        // INICIAR SERVIDOR
        // ----------------------------------------------------

        app.listen(PORT, () => {

            console.log(

                `API Pedidos ejecutándose en http://localhost:${PORT}`

            );

        });

    })


    .catch((error) => {

        console.error(

            'Error al iniciar la aplicación:',

            error

        );

    });