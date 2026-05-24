// Rutas para el módulo de vehículos
// Acá definimos los endpoints y los conectamos con el controlador

const express = require("express");
const router = express.Router();

const {
  listarVehiculos,
  obtenerVehiculo,
  crearVehiculo,
  actualizarVehiculo,
  eliminarVehiculo,
} = require("../controllers/vehiculosController");

// GET /api/vehiculos → lista todos los vehículos
router.get("/", listarVehiculos);

// GET /api/vehiculos/:placa → busca un vehículo por placa
router.get("/:placa", obtenerVehiculo);

// POST /api/vehiculos → crea un nuevo vehículo
router.post("/", crearVehiculo);

// PUT /api/vehiculos/:placa → actualiza un vehículo existente
router.put("/:placa", actualizarVehiculo);

// DELETE /api/vehiculos/:placa → elimina un vehículo
router.delete("/:placa", eliminarVehiculo);

module.exports = router;
