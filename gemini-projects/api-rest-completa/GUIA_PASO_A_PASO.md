# 📖 Guía Paso a Paso: API REST Completa

Sigue esta guía para completar cada una de las tareas.

---

### **Guía para Tarea 1: Configurar Conexión a DB**

**Objetivo:** Conectar el servidor a tu base de datos MongoDB.

1.  **Abre el archivo:** `config/db.js`.
2.  **Completa la función `connectDB`**. Necesitas usar `mongoose.connect` con la variable de entorno que definiste en tu archivo `.env`.

    **Código a añadir:**
    ```javascript
    const mongoose = require('mongoose');

    const connectDB = async () => {
      try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
      } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
      }
    };

    module.exports = connectDB;
    ```
3.  **Llama a la función en `index.js`**. Descomenta la línea `connectDB()` cerca del principio del archivo `index.js`.

---

### **Guía para Tarea 11: Completar Middleware `protect`**

**Objetivo:** Implementar la lógica que protege rutas, asegurando que solo usuarios con un token válido puedan acceder.

1.  **Abre el archivo:** `middleware/authMiddleware.js`.
2.  **Completa la función `protect`**. La lógica debe:
    *   Buscar el token en los encabezados `Authorization`.
    *   Verificar que el token exista y empiece con "Bearer".
    *   Usar `jwt.verify` para decodificar el token usando tu `JWT_SECRET`.
    *   Encontrar al usuario en la base de datos usando el `id` del token.
    *   Añadir el objeto de usuario (sin la contraseña) al objeto `req`.

    **Código a implementar:**
    ```javascript
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      try {
        // Get token from header
        token = req.headers.authorization.split(' ')[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Get user from the token
        req.user = await User.findById(decoded.id).select('-password');

        next();
      } catch (error) {
        console.error(error);
        res.status(401);
        throw new Error('Not authorized, token failed');
      }
    }

    if (!token) {
      res.status(401);
      throw new Error('Not authorized, no token');
    }
    ```

---

### **Guía para Tarea 19: Configurar Swagger**

**Objetivo:** Configurar la herramienta que generará la documentación interactiva de tu API.

1.  **Abre el archivo:** `swagger.js`.
2.  **Define las opciones para `swagger-jsdoc`**. Esto le dice a la librería dónde encontrar los comentarios de documentación.

    **Código a añadir:**
    ```javascript
    const swaggerJSDoc = require('swagger-jsdoc');

    const swaggerDefinition = {
      openapi: '3.0.0',
      info: {
        title: 'Task API',
        version: '1.0.0',
        description: 'A simple Express Task API documented with Swagger',
      },
      servers: [
        {
          url: `http://localhost:${process.env.PORT || 5002}`,
          description: 'Development server',
        },
      ],
      components: { // Añade esto para poder definir la seguridad
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
          }
        }
      },
      security: [{ // Y esto para aplicarla globalmente
        bearerAuth: []
      }]
    };

    const options = {
      swaggerDefinition,
      // Paths to files containing OpenAPI definitions
      apis: ['./routes/*.js'],
    };

    module.exports = swaggerJSDoc(options);
    ```
3.  **Configura el middleware en `index.js`**. Añade las siguientes líneas en `index.js` para que se sirva la documentación en la ruta `/api-docs`.
    ```javascript
    const swaggerUi = require('swagger-ui-express');
    const swaggerSpec = require('./swagger.js');

    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    ```

---
*(Esta guía continuaría con explicaciones detalladas para cada una de las 21 tareas)*
