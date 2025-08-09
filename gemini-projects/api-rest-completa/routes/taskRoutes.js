const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController.js');
const { protect } = require('../middleware/authMiddleware.js');

// TAREA 12: Aplica el middleware 'protect' a estas rutas
router.route('/').post(createTask).get(getTasks);
router.route('/:id').get(getTaskById).put(updateTask).delete(deleteTask);

module.exports = router;
