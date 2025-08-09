# Proyecto Guiado: App de Fitness

Bienvenido al proyecto de App de Fitness. Construirás una aplicación móvil multiplataforma para registrar entrenamientos y seguir el progreso del usuario.

## Stack Tecnológico

- React Native
- Expo
- Firebase (Firestore y Authentication)
- React Navigation
- Formik y Yup para formularios

## Cómo Empezar

Este proyecto usa Expo, lo que facilita mucho el desarrollo. Necesitarás tener un dispositivo móvil (iOS o Android) con la app "Expo Go" instalada, o un emulador configurado en tu ordenador.

```bash
# Navega a la carpeta del proyecto
cd gemini-projects/app-fitness

# Instala las dependencias
npm install

# Configura tu proyecto de Firebase
# 1. Crea un proyecto en https://console.firebase.google.com/
# 2. Activa Firestore y Authentication (con proveedor de Email/Contraseña)
# 3. Registra una app web y copia la configuración.

# Crea un archivo .env a partir del ejemplo
cp .env.example .env

# Pega la configuración de tu proyecto de Firebase en .env

# Inicia el servidor de desarrollo de Expo
npm start
```
Se abrirá una página en tu navegador con un código QR. Escanéalo con la app Expo Go en tu teléfono para abrir la aplicación.

## Tu Misión

1.  Abre `TAREAS.md` para ver la lista de funcionalidades a implementar.
2.  Usa `GUIA_PASO_A_PASO.md` como tu manual de instrucciones.

¡A construir esa app!
