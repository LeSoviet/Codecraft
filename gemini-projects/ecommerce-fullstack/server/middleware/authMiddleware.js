const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User.js');

const protect = asyncHandler(async (req, res, next) => {
  let token;

  // TAREA 9: Implementa la lógica para proteger rutas.
  // 1. Lee el token del header 'Authorization' (debe empezar con 'Bearer').
  // 2. Verifica el token usando jwt.verify.
  // 3. Obtén los datos del usuario desde la base de datos (sin la contraseña) y adjúntalos al objeto `req`.
  // 4. Si todo es correcto, llama a next().
  // 5. Si no hay token o no es válido, devuelve un error 401.

  console.log('TAREA 9: Middleware de autenticación no implementado.');
  next(); // Permitimos el paso por ahora para no bloquear el desarrollo.
});

module.exports = { protect };
