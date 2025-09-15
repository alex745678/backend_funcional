function exito(res, data = null, mensaje = "operacion exitosa", status = 200) {
    return res.status(status).json({
        pk: true,
        mensaje,
        data
    });
}

function fallo(res, mensaje = "Error interno del servidor", status = 500) {
    return res.status(status).json({
        pk: false,
        mensaje
    });
}

module.exports = { exito, fallo };