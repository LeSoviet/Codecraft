const asyncHandler = require('express-async-handler');
const User = require('../models/User.js');
const generateToken = require('../utils/generateToken.js');

// @desc   Auth user & get token
// @route  POST /api/auth/login
// @access Public
const authUser = asyncHandler(async (req, res) => {
  // TAREA 8: Implementa la lógica de login.
  // 1. Obtén email y password del req.body.
  // 2. Busca al usuario por email.
  // 3. Si existe, compara las contraseñas con el método que creaste en la Tarea 6.
  // 4. Si todo es correcto, devuelve los datos del usuario y un token.
  res.status(401).json({ message: 'Lógica de Login no implementada' });
});

// @desc   Register a new user
// @route  POST /api/auth/register
// @access Public
const registerUser = asyncHandler(async (req, res) => {
  // TAREA 7: Implementa la lógica de registro.
  // 1. Obtén name, email y password del req.body.
  // 2. Comprueba si el usuario ya existe.
  // 3. Hashea la contraseña antes de guardarla.
  // 4. Crea el nuevo usuario en la base de datos.
  // 5. Si se crea, devuelve los datos del usuario y un token.
  res.status(400).json({ message: 'Lógica de Registro no implementada' });
});

module.exports = { authUser, registerUser };
