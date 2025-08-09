# 📖 Guía Paso a Paso: Portfolio Interactivo

Sigue esta guía para completar cada una de las tareas.

---

### **Guía para Tarea 2: Cambio de Tema**

**Objetivo:** Implementar la lógica para que el botón con el icono de la luna/sol cambie los colores de la página y guarde la elección.

1.  **Abre el archivo:** `js/main.js`.
2.  **Selecciona los elementos del DOM:** Necesitas el botón de cambio de tema y el `<body>`.
    ```javascript
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    ```
3.  **Crea la función `toggleTheme`**. Esta función cambiará la clase en el `<body>` y actualizará el icono del botón.
    ```javascript
    function toggleTheme() {
      body.classList.toggle('dark-theme');
      const isDark = body.classList.contains('dark-theme');
      themeToggle.textContent = isDark ? '☀️' : '🌙';
      // Tarea: Guarda 'isDark' en localStorage
    }
    ```
4.  **Añade el Event Listener:**
    ```javascript
    themeToggle.addEventListener('click', toggleTheme);
    ```
5.  **Guarda en `localStorage`**. Modifica `toggleTheme` para guardar la preferencia.
    ```javascript
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    ```
6.  **Carga la preferencia al iniciar**. Crea una función que se ejecute al cargar la página para aplicar el tema guardado.
    ```javascript
    function loadTheme() {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
      }
    }
    loadTheme(); // Llama a la función
    ```

---

### **Guía para Tarea 7: Animación de Entrada con GSAP**

**Objetivo:** Animar el texto de la sección principal para que aparezca de forma secuencial y fluida.

1.  **Abre el archivo:** `index.html`. Asegúrate de que GSAP esté incluido (Tarea 6).
2.  **Abre el archivo:** `js/animations.js`.
3.  **Crea una `timeline` de GSAP**. Las timelines son perfectas para secuenciar animaciones.
    ```javascript
    const tl = gsap.timeline();
    ```
4.  **Añade las animaciones a la timeline**. Usaremos `.from()` para animar los elementos *desde* un estado inicial (ej. invisible y desplazado) *hacia* su estado final en el CSS.
    ```javascript
    tl.from('.hero__title', { 
        duration: 1, 
        opacity: 0, 
        y: 50, 
        ease: 'power3.out' 
    })
    .from('.hero__subtitle', { 
        duration: 1, 
        opacity: 0, 
        y: 30, 
        ease: 'power3.out' 
    }, '-=0.7') // El '-=0.7' hace que esta animación empiece 0.7s antes de que termine la anterior
    .from('.hero__button', { 
        duration: 0.8, 
        opacity: 0, 
        y: 20, 
        ease: 'power2.out' 
    }, '-=0.5');
    ```
5.  **Asegúrate de llamar a este script**. En `index.html`, añade `<script src="js/animations.js" defer></script>` al final del `<body>`.

---
*(Esta guía continuaría con explicaciones detalladas para cada una de las 15 tareas)*
