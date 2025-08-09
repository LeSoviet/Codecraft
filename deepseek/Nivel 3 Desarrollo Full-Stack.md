# Nivel 3: Desarrollo Full-Stack

**“Un verdadero artesano no solo construye la fachada, sino que también forja el motor que le da vida. En este nivel, se convertirán en artesanos del software, construyendo aplicaciones web completas, desde el dato hasta el píxel.”**

---

## Introducción: El Ciclo Completo de la Información

Bienvenidos al Nivel 3, el punto de inflexión en su carrera. Hasta ahora, han creado programas que viven y mueren en su propia terminal. Ahora, van a crear aplicaciones que pueden ser accedidas por cualquier persona en el mundo con un navegador web. Se convertirán en **desarrolladores Full-Stack**.

Un desarrollador Full-Stack es un generalista, un profesional que entiende y puede trabajar en las tres capas fundamentales de una aplicación web:

1.  **El Frontend:** Lo que el usuario ve y con lo que interactúa. La interfaz de usuario (UI) en el navegador (HTML, CSS, JavaScript).
2.  **El Backend:** El cerebro de la aplicación. El servidor que recibe las peticiones del usuario, aplica la lógica de negocio y se comunica con la base de datos (Python, Node.js, etc.).
3.  **La Base de Datos:** El almacén persistente de la aplicación. Donde se guardan los datos de los usuarios, los productos, los posts, etc. (SQL, NoSQL).

En este nivel, desmitificarán la web. Seguirán el viaje completo de una petición HTTP: desde un clic en un botón en el frontend, pasando por la API del backend que procesa la lógica, hasta la consulta a la base de datos que recupera o guarda la información, y el camino de vuelta para actualizar la interfaz del usuario. Al finalizar, habrán construido y desplegado una aplicación web real y funcional, la pieza central de su portafolio profesional.

---

## Módulo 1: Desarrollo de Backend con FastAPI

El backend es el motor de nuestra aplicación. Hemos elegido **FastAPI**, un framework web de Python, por su increíble rendimiento, su facilidad de uso y su genial sistema de documentación automática.

### 1.1. APIs RESTful: El Contrato del Backend

Una **API RESTful** es un estilo de arquitectura para diseñar APIs. Se basa en los principios de la web (HTTP) y define un conjunto de reglas para que la comunicación cliente-servidor sea predecible y escalable.

*   **Recursos:** La API expone **recursos**. Un recurso es cualquier objeto o entidad de nuestra aplicación (ej. `Usuario`, `Producto`, `Post`).
*   **Endpoints:** Cada recurso tiene una URL única, un **endpoint** (ej. `/usuarios`, `/productos`).
*   **Métodos HTTP (Verbos):** El cliente utiliza los verbos HTTP para indicar la acción que quiere realizar sobre un recurso:
    *   `GET`: Leer un recurso. (`GET /usuarios` -> dame todos los usuarios; `GET /usuarios/123` -> dame el usuario con ID 123).
    *   `POST`: Crear un nuevo recurso. (`POST /usuarios` -> crea un nuevo usuario con los datos que te envío).
    *   `PUT` / `PATCH`: Actualizar un recurso existente. (`PUT /usuarios/123` -> actualiza el usuario 123).
    *   `DELETE`: Eliminar un recurso. (`DELETE /usuarios/123` -> borra el usuario 123).

### 1.2. Creando nuestra Primera API

```python
# main.py
from fastapi import FastAPI

# 1. Crear una instancia de FastAPI
app = FastAPI()

# 2. Definir un "decorador" de ruta.
# Esto le dice a FastAPI que la función que viene debajo
# manejará las peticiones GET a la URL raíz ("/").
@app.get("/")
def leer_raiz():
    return {"mensaje": "¡Bienvenido a mi primera API!"}

# 3. Definir otro endpoint
@app.get("/items/{item_id}")
def leer_item(item_id: int, q: str | None = None):
    # FastAPI valida automáticamente que item_id sea un entero.
    # q es un parámetro de consulta opcional (ej. /items/5?q=consulta)
    return {"item_id": item_id, "q": q}

# Para ejecutar: uvicorn main:app --reload
```

Una de las mejores características de FastAPI es que genera automáticamente una documentación interactiva. Una vez que la app está corriendo, pueden ir a `http://127.0.0.1:8000/docs` para verla y probar su API.

### 1.3. Validación de Datos con Pydantic

FastAPI usa **Pydantic** para definir "modelos" de datos. Estos modelos son clases que heredan de `BaseModel` y que nos permiten definir la estructura y los tipos de datos que esperamos recibir en una petición. FastAPI se encarga de:

1.  **Validar** los datos de entrada. Si no coinciden con el modelo, devuelve un error claro automáticamente.
2.  **Convertir** los datos al tipo correcto.
3.  **Documentar** el modelo en la API.

```python
from pydantic import BaseModel

class Item(BaseModel):
    nombre: str
    descripcion: str | None = None
    precio: float
    impuesto: float | None = None

@app.post("/items/")
def crear_item(item: Item):
    # Aquí, 'item' es una instancia del modelo Item.
    # FastAPI ya ha validado que el JSON de la petición
    # contiene 'nombre' (str) y 'precio' (float).
    print(f"Creando item: {item.nombre} con precio {item.precio}")
    return item
```

---

## Módulo 2: Bases de Datos

### 2.1. Fundamentos: SQL vs. NoSQL

*   **Bases de Datos Relacionales (SQL):**
    *   **Estructura:** Datos organizados en **tablas** (como hojas de cálculo) que tienen **filas** (registros) y **columnas** (atributos). Las tablas se pueden relacionar entre sí mediante **claves foráneas**.
    *   **Lenguaje:** SQL (Structured Query Language).
    *   **Fortalezas:** Integridad de los datos (gracias a un esquema estricto), transacciones ACID (Atomicidad, Consistencia, Aislamiento, Durabilidad). Ideal para datos estructurados y consistentes.
    *   **Ejemplos:** PostgreSQL, MySQL, SQLite.

*   **Bases de Datos No Relacionales (NoSQL):**
    *   **Estructura:** No tienen un esquema fijo. Pueden almacenar datos en diferentes formatos (documentos JSON, clave-valor, grafos, etc.).
    *   **Fortalezas:** Flexibilidad, escalabilidad horizontal (más fácil de distribuir en muchos servidores). Ideal para datos no estructurados o semi-estructurados y para aplicaciones a gran escala.
    *   **Ejemplos:** MongoDB (documentos), Redis (clave-valor), Neo4j (grafos).

Para este nivel, nos centraremos en **SQL** por su ubicuidad y porque sus principios son fundamentales.

### 2.2. SQL (Structured Query Language)

SQL es el lenguaje estándar para interactuar con bases de datos relacionales.

*   **`CREATE TABLE`**: Define la estructura de una nueva tabla.
    ```sql
    CREATE TABLE usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    ```
*   **`INSERT`**: Añade una nueva fila a una tabla.
    ```sql
    INSERT INTO usuarios (nombre, email) VALUES ('Ana López', 'ana@ejemplo.com');
    ```
*   **`SELECT`**: Consulta y recupera datos.
    ```sql
    -- Seleccionar todos los datos de todos los usuarios
    SELECT * FROM usuarios;

    -- Seleccionar solo el nombre y email de un usuario específico
    SELECT nombre, email FROM usuarios WHERE id = 1;
    ```
*   **`UPDATE`**: Modifica filas existentes.
    ```sql
    UPDATE usuarios SET email = 'ana.lopez@nuevo.com' WHERE id = 1;
    ```
*   **`DELETE`**: Elimina filas.
    ```sql
    DELETE FROM usuarios WHERE id = 1;
    ```

### 2.3. ORM (Object-Relational Mapping)

Escribir SQL directamente en nuestro código Python puede ser tedioso y propenso a errores. Un **ORM** como **SQLAlchemy** actúa como un traductor. Nos permite interactuar con la base de datos usando objetos de Python, y el ORM se encarga de generar las consultas SQL por nosotros.

```python
# Con un ORM, definimos una clase que representa la tabla
class Usuario(Base):
    __tablename__ = "usuarios"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String)
    email = Column(String, unique=True, index=True)

# Y luego operamos con objetos
nuevo_usuario = Usuario(nombre="Juan Pérez", email="juan@ejemplo.com")
db.add(nuevo_usuario)
db.commit()

usuarios = db.query(Usuario).all()
```

---

## Módulo 3: Desarrollo de Frontend

El frontend es la parte de la aplicación que se ejecuta en el navegador del usuario.

### 3.1. Las Tres Tecnologías del Navegador

*   **HTML (HyperText Markup Language):** Es el **esqueleto** de una página web. Define la estructura y el contenido semántico (títulos, párrafos, imágenes, botones, etc.).
*   **CSS (Cascading Style Sheets):** Es la **ropa** de la página web. Se encarga de todo el estilo y la presentación visual (colores, fuentes, espaciado, diseño, animaciones).
*   **JavaScript:** Es el **sistema nervioso** de la página web. Añade interactividad y lógica. Permite que la página responda a las acciones del usuario (clics, envíos de formulario) sin tener que recargarla, y es el lenguaje que usaremos para comunicarnos con nuestra API de backend.

### 3.2. JavaScript Moderno (ES6+)

*   **Manipulación del DOM (Document Object Model):** El navegador representa la estructura HTML como un árbol de objetos llamado DOM. JavaScript puede acceder y manipular este árbol para cambiar dinámicamente el contenido y la apariencia de la página.

    ```javascript
    // Seleccionar un elemento del HTML por su ID
    const titulo = document.getElementById('titulo-principal');
    // Cambiar su contenido
    titulo.textContent = '¡Bienvenido a mi App!';
    ```

*   **Manejo de Eventos:** Podemos "escuchar" eventos que ocurren en los elementos del DOM.

    ```javascript
    const miBoton = document.getElementById('mi-boton');
    miBoton.addEventListener('click', () => {
        alert('¡Has hecho clic!');
    });
    ```

*   **Peticiones Asíncronas con `fetch`:** La función `fetch` es la forma moderna de realizar peticiones HTTP desde JavaScript a nuestra API de backend. Es **asíncrona**, lo que significa que no bloquea la interfaz de usuario mientras espera la respuesta del servidor.

    ```javascript
    async function obtenerItems() {
        try {
            const respuesta = await fetch('http://127.0.0.1:8000/items/');
            if (!respuesta.ok) throw new Error('La petición falló');
            const items = await respuesta.json();
            console.log(items);
            // Aquí iría la lógica para mostrar los items en la página
        } catch (error) {
            console.error("No se pudieron obtener los items:", error);
        }
    }
    ```

---

## Módulo 4: Conexión y Despliegue

### 4.1. Autenticación y Autorización

*   **Autenticación:** ¿Quién eres? El proceso de verificar la identidad de un usuario (normalmente con usuario y contraseña).
*   **Autorización:** ¿Qué tienes permiso para hacer? El proceso de verificar si un usuario autenticado tiene acceso a un recurso específico.
*   **Hashing de Contraseñas:** **NUNCA** se debe guardar una contraseña en texto plano en la base de datos. Se debe guardar un **hash**, que es una representación irreversible de la contraseña. Cuando el usuario inicia sesión, se "hashea" la contraseña que introduce y se compara con el hash guardado.
*   **JWT (JSON Web Tokens):** Una vez que un usuario inicia sesión, el backend genera un token JWT firmado y se lo envía al cliente. El cliente debe incluir este token en las cabeceras de cada petición posterior a rutas protegidas. El backend puede verificar la firma del token para asegurarse de que es válido y de que el usuario es quien dice ser, sin tener que ir a la base de datos en cada petición.

### 4.2. Contenerización con Docker

**Docker** resuelve el clásico problema de "en mi máquina funciona". Permite empaquetar una aplicación con **todas** sus dependencias (el código, el intérprete de Python, las librerías, las variables de entorno, etc.) en una unidad estandarizada llamada **contenedor**.

*   **Dockerfile:** Es un archivo de texto con las instrucciones para construir una imagen de Docker.
*   **Imagen:** Es la plantilla inmutable, el "plano" de nuestro contenedor.
*   **Contenedor:** Es una instancia en ejecución de una imagen. Es ligero, aislado y reproducible en cualquier máquina que tenga Docker instalado.
*   **Docker Compose:** Una herramienta para definir y ejecutar aplicaciones Docker multi-contenedor (ej. un contenedor para nuestro backend de FastAPI y otro para nuestra base de datos PostgreSQL), y conectarlos entre sí.

### 4.3. Despliegue (Deployment)

Desplegar es el proceso de poner nuestra aplicación en un servidor público para que el mundo pueda usarla. Plataformas como **Render**, **Vercel** (para frontend) o **Heroku** han simplificado enormemente este proceso, permitiendo desplegar directamente desde un repositorio de GitHub o a partir de una imagen de Docker.

---

## Proyecto Final del Nivel 3

**Objetivo:** Integrar todos los conocimientos de backend, frontend y bases de datos para construir y desplegar una aplicación web Full-Stack completa.

**Enunciado: "Micro-Blog API y Frontend"**

Deberán desarrollar una aplicación de blog simple pero completa, que constará de dos partes:

1.  **Backend (API RESTful):**
    *   Usando **FastAPI** y **SQLAlchemy**, crear una API para gestionar `Usuarios` y `Posts`.
    *   **Endpoints de Usuarios:** `POST /usuarios` (registro), `POST /token` (login para obtener un JWT).
    *   **Endpoints de Posts:**
        *   `GET /posts` (ver todos los posts, no requiere autenticación).
        *   `POST /posts` (crear un nuevo post, requiere autenticación con JWT).
        *   `PUT /posts/{post_id}` (actualizar un post, requiere que el usuario sea el autor).
        *   `DELETE /posts/{post_id}` (eliminar un post, requiere que el usuario sea el autor).
    *   La base de datos debe ser **PostgreSQL**.
    *   Todo el backend debe estar **dockerizado** usando un `Dockerfile` y un `docker-compose.yml` que también levante la base de datos.

2.  **Frontend (Single Page Application):**
    *   Usando **HTML, CSS y JavaScript puro (sin frameworks)**, crear una interfaz de usuario que consuma la API del backend.
    *   Debe tener una página para ver todos los posts.
    *   Debe tener formularios para el registro y el inicio de sesión de usuarios.
    *   Un usuario autenticado debe poder ver un formulario para crear un nuevo post.
    *   Un usuario autenticado debe poder ver los botones de editar y eliminar **solo en sus propios posts**.

3.  **Despliegue:**
    *   Desplegar el backend (con su base de datos) en una plataforma como **Render**.
    *   Desplegar el frontend en una plataforma como **Vercel** o **Netlify**.
    *   El proyecto final será la entrega de las dos URLs (backend y frontend) y el repositorio de GitHub.