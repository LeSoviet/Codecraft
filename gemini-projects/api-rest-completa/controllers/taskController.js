const asyncHandler = require('express-async-handler');
const Task = require('../models/Task.js');

// @desc    Create a task
const createTask = asyncHandler(async (req, res) => {
  // TAREA 2: Implementa la lógica para crear una tarea.
  res.status(501).json({ message: 'Not Implemented' });
});

// @desc    Get all tasks for a user
const getTasks = asyncHandler(async (req, res) => {
  // TAREA 3: Implementa la lógica para obtener todas las tareas.
  res.status(501).json({ message: 'Not Implemented' });
});

// @desc    Get a single task by ID
const getTaskById = asyncHandler(async (req, res) => {
  // TAREA 4: Implementa la lógica para obtener una tarea por ID.
  res.status(501).json({ message: 'Not Implemented' });
});

// @desc    Update a task
const updateTask = asyncHandler(async (req, res) => {
  // TAREA 5: Implementa la lógica para actualizar una tarea.
  res.status(501).json({ message: 'Not Implemented' });
});

// @desc    Delete a task
const deleteTask = asyncHandler(async (req, res) => {
  // TAREA 6: Implementa la lógica para eliminar una tarea.
  res.status(501).json({ message: 'Not Implemented' });
});

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
