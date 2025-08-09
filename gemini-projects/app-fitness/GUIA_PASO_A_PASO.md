# 📖 Guía Paso a Paso: App de Fitness

Sigue esta guía para completar cada una de las tareas.

---

### **Guía para Tarea 2: Registro de Usuario**

**Objetivo:** Implementar la función que permite a los usuarios crear una cuenta nueva usando su email y contraseña.

1.  **Abre el archivo:** `screens/RegisterScreen.js`.
2.  **Importa las herramientas necesarias:** Necesitarás `getAuth` y `createUserWithEmailAndPassword` de Firebase.
    ```javascript
    import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
    ```
3.  **Localiza la función `handleRegister`**. Actualmente está vacía.
4.  **Implementa la lógica de registro**. Llama a `createUserWithEmailAndPassword` con el email y la contraseña que el usuario introduce en el formulario.

    **Código a añadir dentro de `handleRegister`:**
    ```javascript
    const auth = getAuth();
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in 
        const user = userCredential.user;
        console.log('Usuario registrado:', user.email);
        // Aquí podrías navegar a la pantalla de Home o Login
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorMessage); // Muestra el error al usuario
      });
    ```
5.  **Prueba la funcionalidad**. Ejecuta la app, ve a la pantalla de registro, introduce un email y una contraseña, y presiona el botón. Revisa la consola de Firebase para ver si el usuario fue creado.

---

### **Guía para Tarea 8: Crear Entrenamientos en Firestore**

**Objetivo:** Guardar los datos del formulario de nuevo entrenamiento como un documento en la base de datos de Firestore.

1.  **Abre el archivo:** `screens/AddWorkoutScreen.js`.
2.  **Importa las herramientas de Firestore:**
    ```javascript
    import { getFirestore, collection, addDoc } from 'firebase/firestore';
    import { getAuth } from 'firebase/auth'; // Para obtener el ID del usuario
    ```
3.  **Dentro del `onSubmit` de Formik**, después de `console.log(values)`, añade la lógica para guardar en Firestore.

    **Código a añadir:**
    ```javascript
    const db = getFirestore();
    const auth = getAuth();
    const userId = auth.currentUser.uid; // ¡Importante! Asegúrate de que el usuario esté logueado

    try {
      const docRef = await addDoc(collection(db, "workouts"), {
        userId: userId, // Asocia el workout con el usuario
        name: values.name,
        exercises: values.exercises, // Asumiendo que tienes un campo para ejercicios
        createdAt: new Date(),
      });
      console.log("Document written with ID: ", docRef.id);
      // Navega de vuelta a la pantalla de Home
      navigation.goBack();
    } catch (e) {
      console.error("Error adding document: ", e);
      alert('Error al guardar el entrenamiento.');
    }
    ```
4.  **Asegúrate de que la colección esté segura**. En las reglas de seguridad de Firestore, asegúrate de que un usuario solo pueda escribir documentos si está autenticado y el `userId` del documento coincide con su propio `uid`.

---
*(Esta guía continuaría con explicaciones detalladas para cada una de las 15 tareas)*
