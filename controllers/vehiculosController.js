// Controlador de vehículos
// Acá va toda la lógica relacionada con el CRUD de vehículos

const { vehiculos } = require("../data/db");

// Listar todos los vehículos registrados en el sistema
const listarVehiculos = (req, res) => {
  res.json({
    ok: true,
    mensaje: `Se encontraron ${vehiculos.length} vehículo(s)`,
    data: vehiculos,
  });
};

// Buscar un vehículo específico por su placa
const obtenerVehiculo = (req, res) => {
  const { placa } = req.params;

  // Buscamos la placa sin importar mayúsculas/minúsculas
  const vehiculo = vehiculos.find(
    (v) => v.placa.toUpperCase() === placa.toUpperCase()
  );

  if (!vehiculo) {
    return res.status(404).json({
      ok: false,
      mensaje: `No se encontró ningún vehículo con la placa ${placa}`,
    });
  }

  res.json({ ok: true, data: vehiculo });
};

// Crear (registrar) un nuevo vehículo en el sistema
const crearVehiculo = (req, res) => {
  const { placa, tipo, color, propietario } = req.body;

  // Validamos que vengan todos los campos necesarios
  if (!placa || !tipo || !color || !propietario) {
    return res.status(400).json({
      ok: false,
      mensaje: "Todos los campos son obligatorios: placa, tipo, color, propietario",
    });
  }

  // El tipo solo puede ser carro o moto
  if (tipo !== "carro" && tipo !== "moto") {
    return res.status(400).json({
      ok: false,
      mensaje: "El tipo de vehículo debe ser 'carro' o 'moto'",
    });
  }

  // Verificamos que no exista ya un vehículo con esa placa
  const yaExiste = vehiculos.find(
    (v) => v.placa.toUpperCase() === placa.toUpperCase()
  );

  if (yaExiste) {
    return res.status(400).json({
      ok: false,
      mensaje: `Ya existe un vehículo registrado con la placa ${placa}`,
    });
  }

  // Creamos el nuevo vehículo y lo guardamos
  const nuevoVehiculo = {
    placa: placa.toUpperCase(),
    tipo,
    color,
    propietario,
  };

  vehiculos.push(nuevoVehiculo);

  res.status(201).json({
    ok: true,
    mensaje: "Vehículo registrado correctamente",
    data: nuevoVehiculo,
  });
};

// Actualizar los datos de un vehículo existente
const actualizarVehiculo = (req, res) => {
  const { placa } = req.params;
  const { tipo, color, propietario } = req.body;

  // Buscamos el índice del vehículo en el array
  const indice = vehiculos.findIndex(
    (v) => v.placa.toUpperCase() === placa.toUpperCase()
  );

  if (indice === -1) {
    return res.status(404).json({
      ok: false,
      mensaje: `No se encontró ningún vehículo con la placa ${placa}`,
    });
  }

  // Validamos el tipo si viene en la petición
  if (tipo && tipo !== "carro" && tipo !== "moto") {
    return res.status(400).json({
      ok: false,
      mensaje: "El tipo de vehículo debe ser 'carro' o 'moto'",
    });
  }

  // Actualizamos solo los campos que vienen en el body
  // Si no viene un campo, dejamos el que ya tenía
  vehiculos[indice] = {
    ...vehiculos[indice],
    tipo: tipo || vehiculos[indice].tipo,
    color: color || vehiculos[indice].color,
    propietario: propietario || vehiculos[indice].propietario,
  };

  res.json({
    ok: true,
    mensaje: "Vehículo actualizado correctamente",
    data: vehiculos[indice],
  });
};

// Eliminar un vehículo del sistema
const eliminarVehiculo = (req, res) => {
  const { placa } = req.params;

  const indice = vehiculos.findIndex(
    (v) => v.placa.toUpperCase() === placa.toUpperCase()
  );

  if (indice === -1) {
    return res.status(404).json({
      ok: false,
      mensaje: `No se encontró ningún vehículo con la placa ${placa}`,
    });
  }

  // Sacamos el vehículo del array
  const eliminado = vehiculos.splice(indice, 1)[0];

  res.json({
    ok: true,
    mensaje: `El vehículo con placa ${eliminado.placa} fue eliminado`,
    data: eliminado,
  });
};

module.exports = {
  listarVehiculos,
  obtenerVehiculo,
  crearVehiculo,
  actualizarVehiculo,
  eliminarVehiculo,
};
