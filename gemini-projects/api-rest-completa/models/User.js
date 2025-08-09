const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// TAREA 7: Hashea la contraseña antes de guardar el usuario
userSchema.pre('save', async function (next) {
  // Si la contraseña no se modificó, sigue adelante
  if (!this.isModified('password')) {
    next();
  }
  // Lógica para hashear la contraseña aquí...
});

// TAREA 9: Método para comparar la contraseña introducida con la de la BD
userSchema.methods.matchPassword = async function (enteredPassword) {
  // Lógica para comparar contraseñas aquí...
  return false; // Placeholder
};

module.exports = mongoose.model('User', userSchema);
