// Acá guardamos toda la información del parqueadero en memoria
// Como no usamos base de datos, los datos se pierden al reiniciar el servidor

// Lista de vehículos registrados en el sistema
let vehiculos = [
  {
    placa: "ABC123",
    tipo: "carro",
    color: "rojo",
    propietario: "Carlos Pérez",
  },
  {
    placa: "XYZ789",
    tipo: "moto",
    color: "negro",
    propietario: "Laura Gómez",
  },
];

// Registros de entrada y salida del parqueadero
// Cada registro tiene: placa, horaEntrada, horaSalida, total pagado, etc.
let registros = [];

// Capacidad máxima del parqueadero
const CAPACIDAD_MAXIMA = 20;

module.exports = { vehiculos, registros, CAPACIDAD_MAXIMA };
