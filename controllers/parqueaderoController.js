// Controlador del parqueadero
// Acá manejamos entradas, salidas y el estado general del parqueadero

const { vehiculos, registros, CAPACIDAD_MAXIMA } = require("../data/db");

// Función auxiliar para calcular el costo según el tipo de vehículo y el tiempo
const calcularCosto = (tipo, minutos) => {
  // Si el tiempo es menor a 1 hora, cobramos como si fuera 1 hora completa
  // Math.ceil redondea hacia arriba (ej: 1.3 horas → 2 horas)
  const horas = Math.ceil(minutos / 60);
  const horasACobrar = horas < 1 ? 1 : horas;

  const tarifas = {
    carro: 2000,
    moto: 1000,
  };

  return {
    horas: horasACobrar,
    costo: horasACobrar * tarifas[tipo],
  };
};

// Registrar la entrada de un vehículo al parqueadero
const registrarEntrada = (req, res) => {
  const { placa } = req.body;

  if (!placa) {
    return res.status(400).json({
      ok: false,
      mensaje: "La placa es obligatoria",
    });
  }

  // Verificamos que el vehículo esté registrado en el sistema
  const vehiculo = vehiculos.find(
    (v) => v.placa.toUpperCase() === placa.toUpperCase()
  );

  if (!vehiculo) {
    return res.status(404).json({
      ok: false,
      mensaje: `El vehículo con placa ${placa} no está registrado en el sistema. Primero debe registrarlo.`,
    });
  }

  // Verificamos que el vehículo no esté ya adentro
  const yaEstaAdentro = registros.find(
    (r) => r.placa.toUpperCase() === placa.toUpperCase() && !r.horaSalida
  );

  if (yaEstaAdentro) {
    return res.status(400).json({
      ok: false,
      mensaje: `El vehículo con placa ${placa} ya se encuentra dentro del parqueadero`,
    });
  }

  // Contamos cuántos vehículos hay actualmente adentro
  const vehiculosAdentro = registros.filter((r) => !r.horaSalida).length;

  if (vehiculosAdentro >= CAPACIDAD_MAXIMA) {
    return res.status(400).json({
      ok: false,
      mensaje: `El parqueadero está lleno. Capacidad máxima: ${CAPACIDAD_MAXIMA} vehículos`,
    });
  }

  // Guardamos el registro de entrada con la hora actual
  const nuevoRegistro = {
    id: registros.length + 1,
    placa: vehiculo.placa,
    tipo: vehiculo.tipo,
    propietario: vehiculo.propietario,
    horaEntrada: new Date(),
    horaSalida: null, // null indica que todavía está adentro
    tiempoEnHoras: null,
    totalPagado: null,
  };

  registros.push(nuevoRegistro);

  res.status(201).json({
    ok: true,
    mensaje: `Bienvenido! El vehículo ${vehiculo.placa} ingresó al parqueadero`,
    data: {
      placa: nuevoRegistro.placa,
      propietario: nuevoRegistro.propietario,
      horaEntrada: nuevoRegistro.horaEntrada,
      cuposDisponibles: CAPACIDAD_MAXIMA - vehiculosAdentro - 1,
    },
  });
};

// Registrar la salida de un vehículo y calcular lo que debe pagar
const registrarSalida = (req, res) => {
  const { placa } = req.body;

  if (!placa) {
    return res.status(400).json({
      ok: false,
      mensaje: "La placa es obligatoria",
    });
  }

  // Buscamos el registro de entrada activo (sin hora de salida)
  const indice = registros.findIndex(
    (r) => r.placa.toUpperCase() === placa.toUpperCase() && !r.horaSalida
  );

  if (indice === -1) {
    return res.status(404).json({
      ok: false,
      mensaje: `No se encontró ninguna entrada activa para el vehículo ${placa}. Verifique que haya ingresado al parqueadero.`,
    });
  }

  const registro = registros[indice];
  const horaSalida = new Date();

  // Calculamos cuántos minutos estuvo el vehículo
  const diferenciaMs = horaSalida - new Date(registro.horaEntrada);
  const minutos = Math.floor(diferenciaMs / 1000 / 60);

  // Calculamos el costo con la función auxiliar
  const { horas, costo } = calcularCosto(registro.tipo, minutos);

  // Actualizamos el registro con la información de salida
  registros[indice] = {
    ...registro,
    horaSalida,
    tiempoEnHoras: horas,
    totalPagado: costo,
  };

  res.json({
    ok: true,
    mensaje: `Hasta luego! El vehículo ${registro.placa} salió del parqueadero`,
    data: {
      placa: registro.placa,
      propietario: registro.propietario,
      tipo: registro.tipo,
      horaEntrada: registro.horaEntrada,
      horaSalida,
      tiempoTotal: `${horas} hora(s)`,
      totalPagado: `$${costo.toLocaleString("es-CO")} COP`,
    },
  });
};

// Mostrar el estado actual del parqueadero
const estadoParqueadero = (req, res) => {
  // Filtramos los registros que no tienen hora de salida (están adentro)
  const vehiculosAdentro = registros.filter((r) => !r.horaSalida);
  const cuposDisponibles = CAPACIDAD_MAXIMA - vehiculosAdentro.length;

  res.json({
    ok: true,
    mensaje: "Estado actual del parqueadero",
    data: {
      capacidadMaxima: CAPACIDAD_MAXIMA,
      vehiculosAdentro: vehiculosAdentro.length,
      cuposDisponibles,
      vehiculos: vehiculosAdentro.map((r) => ({
        placa: r.placa,
        tipo: r.tipo,
        propietario: r.propietario,
        horaEntrada: r.horaEntrada,
      })),
    },
  });
};

// Ver el historial completo de entradas y salidas
const historialRegistros = (req, res) => {
  res.json({
    ok: true,
    mensaje: `Historial con ${registros.length} registro(s)`,
    data: registros,
  });
};

module.exports = {
  registrarEntrada,
  registrarSalida,
  estadoParqueadero,
  historialRegistros,
};
