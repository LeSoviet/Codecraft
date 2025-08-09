const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js');
const taskRoutes = require('./routes/taskRoutes.js');
const authRoutes = require('./routes/authRoutes.js');
const { notFound, errorHandler } = require('./middleware/errorMiddleware.js');

// Swagger
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger.js');

dotenv.config();

// TAREA 1: Conectar a la base de datos
// connectDB();

const app = express();
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Documentación con Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// TAREA 15 y 16: Middlewares de errores
// app.use(notFound);
// app.use(errorHandler);

const PORT = process.env.PORT || 5002;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
