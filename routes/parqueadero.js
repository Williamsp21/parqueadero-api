// Rutas del parqueadero: entradas, salidas y estado
const express = require("express");
const router = express.Router();

const {
  registrarEntrada,
  registrarSalida,
  estadoParqueadero,
  historialRegistros,
} = require("../controllers/parqueaderoController");

// POST /api/parqueadero/entrada → registra la entrada de un vehículo
router.post("/entrada", registrarEntrada);

// POST /api/parqueadero/salida → registra la salida y calcula el pago
router.post("/salida", registrarSalida);

// GET /api/parqueadero/estado → muestra quién está adentro y cupos disponibles
router.get("/estado", estadoParqueadero);

// GET /api/parqueadero/historial → muestra todos los registros
router.get("/historial", historialRegistros);

module.exports = router;
