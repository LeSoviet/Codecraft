const asyncHandler = require('express-async-handler');
const User = require('../models/User.js');
const jwt = require('jsonwebtoken');

// @desc    Register a new user
const registerUser = asyncHandler(async (req, res) => {
  // TAREA 8: Implementa la lógica de registro.
  res.status(501).json({ message: 'Not Implemented' });
});

// @desc    Auth user & get token
const authUser = asyncHandler(async (req, res) => {
  // TAREA 10: Implementa la lógica de login.
  res.status(501).json({ message: 'Not Implemented' });
});

module.exports = { registerUser, authUser };
