# ✅ Tareas: API REST Completa

Completa las siguientes tareas para construir una API robusta y profesional.

### Parte 1: Lógica de Negocio (CRUD)

- [ ] **Tarea 1:** Configura la conexión a MongoDB en `config/db.js`.
- [ ] **Tarea 2:** Implementa la función `createTask` en `controllers/taskController.js`.
- [ ] **Tarea 3:** Implementa la función `getTasks` para devolver todas las tareas.
- [ ] **Tarea 4:** Implementa la función `getTaskById`.
- [ ] **Tarea 5:** Implementa la función `updateTask`.
- [ ] **Tarea 6:** Implementa la función `deleteTask`.

### Parte 2: Autenticación y Autorización

- [ ] **Tarea 7:** Completa el modelo `User` añadiendo un método para hashear la contraseña antes de guardarla.
- [ ] **Tarea 8:** Implementa la ruta de registro de usuario en `controllers/authController.js`.
- [ ] **Tarea 9:** Completa el método `matchPassword` en el modelo `User` para comparar contraseñas.
- [ ] **Tarea 10:** Implementa la ruta de login (`authUser`) para autenticar y generar un JWT.
- [ ] **Tarea 11:** Completa el middleware `protect` en `middleware/authMiddleware.js` para validar el JWT.
- [ ] **Tarea 12:** Aplica el middleware `protect` a todas las rutas de tareas para que solo los usuarios logueados puedan acceder.
- [ ] **Tarea 13:** Modifica la lógica de creación de tareas (`createTask`) para que cada tarea se asocie al usuario que la creó (`req.user.id`).
- [ ] **Tarea 14:** Modifica `getTasks` para que solo devuelva las tareas del usuario logueado.

### Parte 3: Validación y Manejo de Errores

- [ ] **Tarea 15:** Implementa un middleware de manejo de errores para rutas no encontradas (404).
- [ ] **Tarea 16:** Implementa un middleware de manejo de errores global que capture cualquier otro error (500).
- [ ] **Tarea 17:** Añade validación de datos a la ruta de registro (`registerUser`) para asegurar que el email es válido y la contraseña tiene un mínimo de 6 caracteres.
- [ ] **Tarea 18:** Añade validación a la ruta de creación de tareas (`createTask`) para asegurar que el título no esté vacío.

### Parte 4: Documentación

- [ ] **Tarea 19:** Configura `swagger-jsdoc` y `swagger-ui-express` en `swagger.js`.
- [ ] **Tarea 20:** Añade la documentación en formato JSDoc a las rutas de autenticación (`authRoutes.js`).
- [ ] **Tarea 21:** Añade la documentación a las rutas de tareas (`taskRoutes.js`).
