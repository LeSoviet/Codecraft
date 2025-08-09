# 📖 Guía Paso a Paso: Proyecto E-commerce Full-Stack

Usa esta guía como referencia para completar las tareas. Contiene explicaciones y los fragmentos de código que necesitarás.

---

### **Guía para Tarea 4: Obtener Productos Reales**

**Objetivo:** Modificar el controlador del backend para que consulte la base de datos de MongoDB y devuelva los productos reales.

1.  **Abre el archivo:** `server/controllers/productController.js`.
2.  **Importa el modelo `Product`** al principio del archivo. Necesitamos el modelo para poder interactuar con la colección de productos.
    ```javascript
    const Product = require('../models/Product.js');
    ```
3.  **Localiza la función `getProducts`**. Verás que actualmente devuelve datos estáticos (mock).
4.  **Reemplaza la lógica actual** con una llamada asíncrona a la base de datos. Usaremos `Product.find({})` para obtener todos los documentos de la colección.

    **Código a reemplazar:**
    ```javascript
    // @desc   Fetch all products
    // @route  GET /api/products
    // @access Public
    const getProducts = (req, res) => {
      res.json(products); // 'products' viene del archivo de datos de prueba
    };
    ```

    **Nuevo código:**
    ```javascript
    const asyncHandler = require('express-async-handler'); // ¡No olvides importar esto!

    // @desc   Fetch all products
    // @route  GET /api/products
    // @access Public
    const getProducts = asyncHandler(async (req, res) => {
      const products = await Product.find({});
      res.json(products);
    });
    ```
    *Nota: Usamos `express-async-handler` para no tener que escribir bloques `try...catch` en todas nuestras rutas asíncronas. ¡Asegúrate de que esté importado!*

5.  **¡Prueba tu cambio!** Si reinicias tu servidor y vas a `http://localhost:5001/api/products`, ahora deberías ver los productos de tu base de datos (o un array vacío si aún no has añadido ninguno).

---

### **Guía para Tarea 12: Crear Reducers del Carrito**

**Objetivo:** Implementar la lógica dentro del "slice" de Redux para manejar el estado del carrito.

1.  **Abre el archivo:** `client/src/store/cartSlice.js`.
2.  **Analiza la estructura:** Verás un `initialState` con un array `cartItems`. También verás una sección `reducers` vacía. Aquí es donde añadiremos nuestra lógica.
3.  **Implementa el reducer `addToCart`:** Esta función recibirá el estado actual y una `action`. El `payload` de la acción será el producto que queremos añadir.

    **Lógica clave:**
    *   Comprueba si el producto ya existe en el carrito.
    *   Si existe, actualiza la cantidad (`qty`).
    *   Si no existe, añádelo al array `cartItems`.
    *   Guarda el nuevo estado del carrito en `localStorage` para que persista.

    **Código para la sección `reducers`:**
    ```javascript
    reducers: {
      addToCart: (state, action) => {
        const item = action.payload;
        const existItem = state.cartItems.find((x) => x.product === item.product);

        if (existItem) {
          state.cartItems = state.cartItems.map((x) =>
            x.product === existItem.product ? item : x
          );
        } else {
          state.cartItems = [...state.cartItems, item];
        }

        // Actualiza el estado y localStorage
        state.itemsPrice = Number(state.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2));
        state.totalPrice = state.itemsPrice; // Simplificado por ahora
        localStorage.setItem('cart', JSON.stringify(state));
      },
      // Aquí irá el reducer para removeFromCart
    }
    ```
4.  **Implementa el reducer `removeFromCart`:**
    ```javascript
    // Añade esto dentro del objeto reducers, después de addToCart
    removeFromCart: (state, action) => {
        state.cartItems = state.cartItems.filter((x) => x.product !== action.payload);
        
        // Actualiza el estado y localStorage
        state.itemsPrice = Number(state.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2));
        state.totalPrice = state.itemsPrice;
        localStorage.setItem('cart', JSON.stringify(state));
    },
    ```
5.  **Exporta las acciones:** No olvides exportar las acciones para poder usarlas en tus componentes.
    ```javascript
    // Al final del archivo
    export const { addToCart, removeFromCart } = cartSlice.actions;
    ```

---
*(Esta guía continuaría con explicaciones detalladas para cada una de las 20+ tareas)*
