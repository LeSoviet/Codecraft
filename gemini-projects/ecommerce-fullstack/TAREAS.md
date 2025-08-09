# ✅ Tareas: Proyecto E-commerce Full-Stack

Completa las siguientes tareas en orden para finalizar la aplicación. ¡Marca cada casilla cuando termines!

---

### Parte 1: Configuración y Backend

- [ ] **Tarea 1:** Configura tus variables de entorno en un archivo `.env` en la carpeta `server`.
- [ ] **Tarea 2:** Implementa la lógica de conexión a la base de datos en `server/config/db.js`.
- [ ] **Tarea 3:** Llama a la función de conexión a la base de datos en `server/index.js` para que el servidor se conecte al iniciar.
- [ ] **Tarea 4:** Modifica el `productController.js` para que la función `getProducts` obtenga los productos reales de MongoDB en lugar de los datos de prueba.
- [ ] **Tarea 5:** Implementa la función `getProductById` en `productController.js` para buscar un único producto en la base de datos.
- [ ] **Tarea 6:** Completa el modelo de `User` en `server/models/User.js` añadiendo un método para comparar contraseñas.
- [ ] **Tarea 7:** Implementa la lógica de registro de usuario en `authController.js`, incluyendo el hash de la contraseña.
- [ ] **Tarea 8:** Implementa la lógica de login en `authController.js`, comparando la contraseña y generando un JSON Web Token (JWT).
- [ ] **Tarea 9:** Completa el `authMiddleware.js` para proteger rutas verificando el JWT.
- [ ] **Tarea 10:** Aplica el `authMiddleware` a las rutas que necesiten protección (ej: crear un pedido).

---

### Parte 2: Frontend y Lógica de Cliente

- [ ] **Tarea 11:** Configura el `proxy` en el `client/package.json` para evitar problemas de CORS con el backend.
- [ ] **Tarea 12:** Crea las acciones y reducers en `client/src/store/cartSlice.js` para añadir y eliminar productos del carrito.
- [ ] **Tarea 13:** Implementa la lógica en `Product.tsx` para que el botón "Añadir al Carrito" despache la acción correspondiente de Redux.
- [ ] **Tarea 14:** Conecta el componente `Header.tsx` al estado del carrito para mostrar el número de artículos.
- [ ] **Tarea 15:** Desarrolla la `CartPage.tsx` para mostrar los productos del carrito, las cantidades y el precio total.
- [ ] **Tarea 16:** Implementa la funcionalidad para cambiar la cantidad y eliminar artículos desde la `CartPage.tsx`.
- [ ] **Tarea 17:** Completa el `authSlice.js` con los reducers para manejar el estado de login, logout y registro.
- [ ] **Tarea 18:** Implementa la lógica de `LoginPage.tsx` para que el formulario despache la acción de login y redirija al usuario si tiene éxito.
- [ ] **Tarea 19:** Implementa la lógica de `RegisterPage.tsx` para registrar nuevos usuarios.
- [ ] **Tarea 20:** Modifica el `Header.tsx` para que muestre el nombre del usuario y un menú desplegable con "Perfil" y "Cerrar Sesión" si está logueado.

---

### Parte 3: Tareas Adicionales (Bonus)

- [ ] **Bonus 1:** Crea un componente `PrivateRoute.tsx` que use el estado de autenticación para proteger rutas del frontend como `/profile`.
- [ ] **Bonus 2:** Implementa una barra de búsqueda para filtrar productos por nombre.
- [ ] **Bonus 3:** Añade notificaciones (toast) para acciones como "Producto añadido al carrito" o "Login exitoso".
