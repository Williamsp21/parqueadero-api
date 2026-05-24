# Sistema de Gestión de Parqueadero — API REST

Proyecto académico desarrollado con Node.js y Express.
API REST para gestionar vehículos, entradas y salidas de un parqueadero.

---

## Estructura del Proyecto

```
parqueadero/
├── server.js                        → Archivo principal, arranca el servidor
├── package.json                     → Dependencias del proyecto
├── data/
│   └── db.js                        → "Base de datos" en memoria (arrays)
├── routes/
│   ├── vehiculos.js                 → Rutas del CRUD de vehículos
│   └── parqueadero.js               → Rutas de entradas, salidas y estado
└── controllers/
    ├── vehiculosController.js       → Lógica del CRUD de vehículos
    └── parqueaderoController.js     → Lógica del parqueadero
```

---

## Cómo ejecutar el proyecto

### 1. Instalar dependencias
```bash
npm install
```

### 2. Iniciar el servidor
```bash
node server.js
```

El servidor quedará corriendo en: **http://localhost:3000**

---

##  Tarifas del parqueadero

| Tipo de vehículo | Tarifa por hora |
|-----------------|-----------------|
| Carro           | $2.000 COP      |
| Moto            | $1.000 COP      |

>  Si el tiempo es menor a 1 hora, se cobra como 1 hora completa.
> Las horas se redondean hacia arriba (ej: 1h 10min = 2 horas).

---

## Endpoints disponibles

### 🚙 Vehículos (`/api/vehiculos`)

| Método | Endpoint                   | Descripción              |
|--------|----------------------------|--------------------------|
| GET    | /api/vehiculos             | Listar todos los vehículos |
| GET    | /api/vehiculos/:placa      | Buscar vehículo por placa |
| POST   | /api/vehiculos             | Crear vehículo           |
| PUT    | /api/vehiculos/:placa      | Actualizar vehículo      |
| DELETE | /api/vehiculos/:placa      | Eliminar vehículo        |

### Parqueadero (`/api/parqueadero`)

| Método | Endpoint                        | Descripción              |
|--------|---------------------------------|--------------------------|
| GET    | /api/parqueadero/estado         | Ver estado actual        |
| GET    | /api/parqueadero/historial      | Ver historial de registros |
| POST   | /api/parqueadero/entrada        | Registrar entrada        |
| POST   | /api/parqueadero/salida         | Registrar salida y pagar |

---

## Ejemplos para probar en Postman

---

### Listar vehículos
```
GET http://localhost:3000/api/vehiculos
```
**Respuesta:**
```json
{
  "ok": true,
  "mensaje": "Se encontraron 2 vehículo(s)",
  "data": [
    { "placa": "ABC123", "tipo": "carro", "color": "rojo", "propietario": "Carlos Pérez" }
  ]
}
```

---

### Buscar vehículo por placa
```
GET http://localhost:3000/api/vehiculos/ABC123
```

---

### Crear vehículo
```
POST http://localhost:3000/api/vehiculos
Content-Type: application/json

{
  "placa": "MNO321",
  "tipo": "carro",
  "color": "blanco",
  "propietario": "Andrés Martínez"
}
```
**Respuesta:**
```json
{
  "ok": true,
  "mensaje": "Vehículo registrado correctamente",
  "data": { "placa": "MNO321", "tipo": "carro", "color": "blanco", "propietario": "Andrés Martínez" }
}
```

---

### Actualizar vehículo
```
PUT http://localhost:3000/api/vehiculos/MNO321
Content-Type: application/json

{
  "color": "gris",
  "propietario": "Andrés R. Martínez"
}
```

---

### Eliminar vehículo
```
DELETE http://localhost:3000/api/vehiculos/MNO321
```

---

### Ver estado del parqueadero
```
GET http://localhost:3000/api/parqueadero/estado
```
**Respuesta:**
```json
{
  "ok": true,
  "mensaje": "Estado actual del parqueadero",
  "data": {
    "capacidadMaxima": 20,
    "vehiculosAdentro": 1,
    "cuposDisponibles": 19,
    "vehiculos": [
      {
        "placa": "ABC123",
        "tipo": "carro",
        "propietario": "Carlos Pérez",
        "horaEntrada": "2025-03-10T14:30:00.000Z"
      }
    ]
  }
}
```

---

### Registrar entrada
```
POST http://localhost:3000/api/parqueadero/entrada
Content-Type: application/json

{
  "placa": "ABC123"
}
```
**Respuesta:**
```json
{
  "ok": true,
  "mensaje": "Bienvenido! El vehículo ABC123 ingresó al parqueadero",
  "data": {
    "placa": "ABC123",
    "propietario": "Carlos Pérez",
    "horaEntrada": "2025-03-10T14:30:00.000Z",
    "cuposDisponibles": 19
  }
}
```

---

### Registrar salida
```
POST http://localhost:3000/api/parqueadero/salida
Content-Type: application/json

{
  "placa": "ABC123"
}
```
**Respuesta:**
```json
{
  "ok": true,
  "mensaje": "Hasta luego! El vehículo ABC123 salió del parqueadero",
  "data": {
    "placa": "ABC123",
    "propietario": "Carlos Pérez",
    "tipo": "carro",
    "horaEntrada": "2025-03-10T14:30:00.000Z",
    "horaSalida": "2025-03-10T16:45:00.000Z",
    "tiempoTotal": "3 hora(s)",
    "totalPagado": "$6.000 COP"
  }
}
```

---

## Validaciones implementadas

- No se puede registrar un vehículo con una placa que ya existe
- No se puede hacer entrar un vehículo que no está en el sistema
- No se puede hacer entrar un vehículo que ya está adentro
- No se puede registrar salida si el vehículo no ha entrado
- El tipo solo acepta "carro" o "moto"
- Todos los campos son obligatorios al crear un vehículo

---

## Notas importantes

- Los datos se guardan **en memoria**, así que al reiniciar el servidor se pierden
- El proyecto incluye 2 vehículos de ejemplo al iniciar (ABC123 y XYZ789)
- Las placas no distinguen entre mayúsculas y minúsculas

---

*Proyecto desarrollado para la materia de Desarrollo de Software — Ingeniería de Sistemas*
