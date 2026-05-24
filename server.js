// Archivo principal del servidor
// Acá arrancamos Express y conectamos todas las rutas

const express = require("express");
const app = express();

// Puerto donde va a correr el servidor
const PORT = 3000;

// Middleware para que Express pueda leer JSON en el body de las peticiones
app.use(express.json());

// Importamos las rutas
const vehiculosRoutes = require("./routes/vehiculos");
const parqueaderoRoutes = require("./routes/parqueadero");

// Conectamos las rutas con sus prefijos
app.use("/api/vehiculos", vehiculosRoutes);
app.use("/api/parqueadero", parqueaderoRoutes);

// Ruta de bienvenida para verificar que el servidor está funcionando
app.get("/", (req, res) => {
  res.json({
    ok: true,
    mensaje: "API del Sistema de Parqueadero funcionando correctamente 🚗",
    endpoints: {
      vehiculos: "/api/vehiculos",
      parqueadero: "/api/parqueadero",
    },
  });
});

// Manejador para rutas que no existen
app.use((req, res) => {
  res.status(404).json({
    ok: false,
    mensaje: "Esta ruta no existe. Verifica el endpoint.",
  });
});

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📋 Endpoints disponibles:`);
  console.log(`   GET  http://localhost:${PORT}/api/vehiculos`);
  console.log(`   POST http://localhost:${PORT}/api/vehiculos`);
  console.log(`   GET  http://localhost:${PORT}/api/parqueadero/estado`);
  console.log(`   POST http://localhost:${PORT}/api/parqueadero/entrada`);
  console.log(`   POST http://localhost:${PORT}/api/parqueadero/salida`);
});
