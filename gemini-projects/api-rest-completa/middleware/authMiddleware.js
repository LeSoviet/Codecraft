const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User.js');

const protect = asyncHandler(async (req, res, next) => {
  let token;

  // TAREA 11: Implementa la lógica para proteger rutas.
  console.log('Ruta no protegida, middleware no implementado.');
  next();
});

module.exports = { protect };
