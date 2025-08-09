# ✅ Tareas: App de Fitness

Completa las siguientes tareas para construir una aplicación móvil funcional y atractiva.

### Parte 1: Autenticación de Usuarios

- [ ] **Tarea 1:** Configura la conexión a Firebase en `firebaseConfig.js` utilizando tus variables de entorno.
- [ ] **Tarea 2:** Implementa la lógica de registro de usuario en la pantalla `RegisterScreen.js` usando Firebase Authentication.
- [ ] **Tarea 3:** Implementa la lógica de inicio de sesión en `LoginScreen.js`.
- [ ] **Tarea 4:** Crea un `AuthContext` para gestionar el estado del usuario en toda la aplicación.
- [ ] **Tarea 5:** Configura la navegación para que muestre las pantallas de Login/Registro si el usuario no está autenticado, y las pantallas principales de la app si lo está.
- [ ] **Tarea 6:** Implementa la funcionalidad de "Cerrar Sesión".

### Parte 2: Funcionalidad Principal (Entrenamientos)

- [ ] **Tarea 7:** Diseña el modelo de datos para los "Entrenamientos" (Workouts) y "Ejercicios" (Exercises) en un papel o diagrama.
- [ ] **Tarea 8:** Implementa la lógica en `AddWorkoutScreen.js` para que el formulario (usando Formik) cree un nuevo documento de entrenamiento en Firestore.
- [ ] **Tarea 9:** Modifica `HomeScreen.js` para que lea y muestre la lista de entrenamientos del usuario desde Firestore.
- [ ] **Tarea 10:** Haz que cada elemento de la lista en `HomeScreen` sea navegable hacia `WorkoutDetailScreen.js`.
- [ ] **Tarea 11:** Implementa la funcionalidad para eliminar un entrenamiento desde la pantalla de detalle.

### Parte 3: Seguimiento y Visualización

- [ ] **Tarea 12:** En `WorkoutDetailScreen.js`, añade la funcionalidad para marcar un entrenamiento como "Completado".
- [ ] **Tarea 13:** Crea una colección en Firestore para registrar el historial de entrenamientos completados por el usuario.
- [ ] **Tarea 14:** Implementa la pantalla `ProgressScreen.js` para que muestre estadísticas básicas (ej. total de entrenamientos completados).
- [ ] **Tarea 15:** (Bonus) Utiliza una librería de gráficos (como `react-native-chart-kit`) para mostrar un gráfico con los entrenamientos completados por semana.
