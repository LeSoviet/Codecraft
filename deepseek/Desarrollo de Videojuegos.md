# Especialización: Desarrollo de Videojuegos

**“Los juegos son la forma más elevada de arte, donde el artista no solo presenta su visión, sino que invita al espectador a vivir dentro de ella. Como desarrolladores, no somos meros programadores; somos arquitectos de mundos.”**

---

## Introducción: Más Allá del Código

Bienvenidos a la especialización en Desarrollo de Videojuegos. Este no es un camino para quienes solo buscan programar; es una vocación para quienes desean crear experiencias, evocar emociones y contar historias interactivas. Un videojuego exitoso es una sinfonía de disciplinas: arte, música, narrativa, psicología y, por supuesto, una programación impecable que actúa como el escenario invisible donde toda la magia ocurre.

En esta cátedra, aprenderán que un `if/else` puede ser la diferencia entre la vida y la muerte de un personaje, que un bucle `for` puede generar un universo procedural infinito, y que una clase bien diseñada puede definir las leyes físicas de un mundo entero. Nos sumergiremos en los motores de juego más potentes de la industria, no como simples herramientas, sino como lienzos digitales. Aprenderán a pensar como un **Diseñador de Juegos**, a prototipar ideas rápidamente y, lo más importante, a encontrar la **diversión**.

Esta especialización los equipará con las habilidades técnicas para construir juegos complejos en 2D y 3D, pero también con el marco conceptual para diseñar sistemas de juego que sean justos, atractivos y memorables. Prepárense para jugar, analizar, deconstruir y, finalmente, crear.

---

## Módulo 1: Fundamentos del Diseño de Videojuegos (Game Design)

Antes de escribir una sola línea de código, debemos entender qué hace que un juego funcione. El Game Design es el proceso de crear las reglas, los sistemas y el contenido de un juego.

### 1.1. La Anatomía de la Diversión

*   **Bucles de Jugabilidad (Gameplay Loops):** Son el corazón de cualquier juego. Es una secuencia de acciones que el jugador repite. Un buen bucle es adictivo y satisfactorio.
    *   **Ejemplo (Super Mario):**
        1.  **Acción:** El jugador ve un Goomba.
        2.  **Desafío:** ¿Cómo lo supero? (Saltar sobre él).
        3.  **Recompensa:** El Goomba desaparece, quizás suena un sonido satisfactorio.
    *   Existen bucles a micro-escala (saltar un enemigo), a media-escala (completar un nivel) y a macro-escala (rescatar a la princesa).
*   **Teoría del Flujo (Flow):** Un estado mental de inmersión total en una actividad. Se logra cuando el nivel de **desafío** está perfectamente equilibrado con el nivel de **habilidad** del jugador. Si el desafío es demasiado alto, genera ansiedad. Si es demasiado bajo, genera aburrimiento.

### 1.2. El Framework MDA (Mecánicas, Dinámicas, Estéticas)

MDA es una herramienta formal para analizar y diseñar juegos. Nos obliga a pensar desde dos perspectivas: la del diseñador y la del jugador.

*   **Mecánicas:** Son las reglas y los componentes base del juego. Son las acciones que el jugador puede realizar y los algoritmos que rigen el mundo del juego. *Ejemplo: Las piezas del ajedrez solo pueden moverse de cierta manera; la gravedad en un juego de plataformas.*
*   **Dinámicas:** Es el comportamiento del sistema que emerge cuando el jugador interactúa con las mecánicas. Es la "jugabilidad" en acción. *Ejemplo: Una estrategia de "jaque pastor" en ajedrez no es una regla (mecánica), sino una dinámica que surge de la interacción de las reglas.*
*   **Estéticas:** Son las respuestas emocionales que se evocan en el jugador. Son el objetivo final del diseño. Ejemplos de estéticas son: **Sensación** (juegos que son un placer sensorial), **Fantasía** (juegos que te transportan a otro mundo), **Narrativa** (juegos que cuentan una historia), **Desafío** (juegos que ponen a prueba tu habilidad), **Comunidad** (juegos sociales).

### 1.3. Prototipado y el Documento de Diseño (GDD)

*   **Prototipado Rápido:** Las ideas son baratas. La ejecución es cara. Antes de construir un juego complejo, se deben crear **prototipos** para probar la mecánica central. Estos pueden ser en papel, con un tablero o con herramientas digitales muy simples. El objetivo es responder una pregunta: **¿Es divertido?**
*   **El GDD (Game Design Document):** Es el documento vivo que sirve como la visión central del proyecto. Describe cada aspecto del juego: la historia, los personajes, las mecánicas, el diseño de niveles, el arte, el sonido, etc. Es la fuente de verdad para todo el equipo de desarrollo.

---

## Módulo 2: Desarrollo 2D con Godot Engine

**Godot** es un motor de juegos open-source, ligero y potente, ideal para el desarrollo 2D y para aprender los fundamentos de los motores de juego modernos.

### 2.1. La Filosofía de Godot: Nodos y Escenas

Todo en Godot es una **Escena**. Una escena es una colección de **Nodos**. Un nodo es el bloque de construcción más pequeño y puede ser casi cualquier cosa: un sprite, un sonido, una cámara, una forma de colisión, etc. Los nodos se organizan en una estructura de árbol. Esta arquitectura de "todo es una escena" es increíblemente flexible y permite componer elementos de forma muy intuitiva.

### 2.2. GDScript: El Lenguaje del Motor

GDScript es el lenguaje de scripting nativo de Godot. Su sintaxis está fuertemente inspirada en Python, por lo que les resultará muy familiar y fácil de aprender. La clave de GDScript es que está profundamente integrado con el motor, lo que permite un acceso muy directo a los nodos y sus propiedades.

```gdscript
# Script de un jugador en un juego de plataformas
extends KinematicBody2D

const VELOCIDAD = 300
const GRAVEDAD = 900
const SALTO = -400

var velocidad_actual = Vector2.ZERO

func _physics_process(delta):
    # Aplicar gravedad
    velocidad_actual.y += GRAVEDAD * delta

    # Movimiento horizontal
    if Input.is_action_pressed("ui_right"):
        velocidad_actual.x = VELOCIDAD
    elif Input.is_action_pressed("ui_left"):
        velocidad_actual.x = -VELOCIDAD
    else:
        velocidad_actual.x = 0

    # Salto
    if is_on_floor() and Input.is_action_just_pressed("ui_up"):
        velocidad_actual.y = SALTO

    # Mover el personaje
    move_and_slide(velocidad_actual, Vector2.UP)
```

### 2.3. Creación de un Juego 2D Completo

*   **Tilemaps:** Para construir niveles 2D de forma eficiente usando un conjunto de "baldosas" o *tiles*.
*   **Animación:** Uso de `SpriteFrames` y el nodo `AnimationPlayer` para crear animaciones complejas, no solo de sprites, sino de cualquier propiedad de un nodo (posición, color, etc.).
*   **Físicas 2D:** Entender la diferencia entre los distintos tipos de cuerpos físicos (`KinematicBody2D`, `RigidBody2D`, `StaticBody2D`).
*   **UI (Interfaz de Usuario):** El sistema de nodos de control de Godot para crear menús, contadores de puntos (HUDs) y otros elementos de la interfaz.

### Proyecto del Módulo

**Enunciado:** Crear un juego 2D completo tipo "Vampire Survivors". El jugador controla un personaje que ataca automáticamente, y el objetivo es sobrevivir a oleadas de enemigos que aparecen progresivamente. El jugador debe poder recoger experiencia de los enemigos derrotados para subir de nivel y elegir nuevas armas o mejoras.

---

## Módulo 3: Desarrollo 3D con Unity

**Unity** es uno de los motores de juego más populares y versátiles del mundo, utilizado para crear desde juegos indie hasta títulos AAA. Su fuerte es el desarrollo 3D.

### 3.1. El Ecosistema de Unity y C#

*   **Arquitectura de Componentes:** A diferencia del enfoque de nodos de Godot, Unity utiliza una arquitectura de **Entidad-Componente**. Un `GameObject` es un contenedor vacío. Su comportamiento y apariencia se definen por los **Componentes** que se le añaden (ej. un componente `MeshRenderer` para que se vea, un `Rigidbody` para que tenga físicas, y un `Script` personalizado para la lógica).
*   **C# (C Sharp):** Es el lenguaje de scripting de Unity. Es un lenguaje de tipado estático, más verboso que GDScript, pero también más robusto para proyectos grandes. Aprenderán los fundamentos de C# en el contexto del desarrollo de juegos.

### 3.2. Físicas, Iluminación y Renderizado en 3D

*   **El Pipeline de Renderizado:** Comprenderán a alto nivel cómo Unity transforma los modelos 3D en los píxeles 2D que ven en la pantalla. Se introducirán conceptos como los **Shaders**.
*   **Iluminación:** Tipos de luces (direccionales, puntuales, focos), sombras, y la diferencia entre iluminación en tiempo real e iluminación "horneada" (baked) para optimizar el rendimiento.
*   **Cámaras y Post-procesado:** Efectos que se aplican sobre la imagen final de la cámara para mejorar drásticamente el aspecto visual del juego (corrección de color, bloom, viñeteado, etc.).

### 3.3. Mecánicas de Juego 3D

*   **Controladores de Personaje:** Implementarán un controlador en primera persona (FPS) y uno en tercera persona, manejando la entrada del jugador, el movimiento y la rotación de la cámara.
*   **Raycasting:** Una técnica fundamental que consiste en lanzar un rayo invisible desde un punto en una dirección para detectar con qué colisiona. Se usa para todo: disparos, interacción con objetos, IA, etc.

### Proyecto del Módulo

**Enunciado:** Desarrollar un prototipo de juego de puzzles en primera persona en 3D, al estilo de "Portal". El jugador deberá navegar por una serie de salas, y en cada una deberá resolver un puzzle usando una "pistola de gravedad" que le permita coger y mover cubos para colocarlos sobre botones que abren la puerta a la siguiente sala.

---

## Módulo 4: Tópicos Avanzados y Publicación

### 4.1. Inteligencia Artificial (IA) para Juegos

*   **Máquinas de Estado Finitas (FSM):** Un modelo clásico para definir el comportamiento de la IA. Un enemigo puede estar en el estado `PATRULLANDO`, `PERSIGUIENDO` o `ATACANDO`, y transiciona entre estos estados en función de eventos (ej. "ver al jugador").
*   **NavMesh (Navigation Mesh):** Un sistema que pre-calcula las áreas por las que un agente de IA puede caminar en un nivel. Permite implementar algoritmas de **Pathfinding** (búsqueda de caminos) de forma muy eficiente para que los enemigos puedan navegar por entornos complejos sin chocar con las paredes.

### 4.2. Gráficos por Procedimiento y Shaders

*   **Generación de Contenido Procedural (PCG):** Crear contenido (niveles, mazmorras, planetas, ítems) mediante algoritmos en lugar de a mano. Esto permite una rejugabilidad casi infinita. Se explorarán algoritmos como el ruido Perlin para generar terreno.
*   **Introducción a la Programación de Shaders:** Un **shader** es un pequeño programa que se ejecuta en la tarjeta gráfica (GPU) y que define cómo se renderiza un objeto (su color, textura, brillo, etc.). Aprenderán a escribir shaders básicos para crear efectos visuales únicos, como un escudo de energía parpadeante o la distorsión del agua.

### 4.3. Optimización y Monetización

*   **Profiling y Optimización:** Aprenderán a usar el **Profiler** de Unity para encontrar cuellos de botella en el rendimiento, ya sea en la CPU (código ineficiente) o en la GPU (demasiados polígonos, shaders complejos), y a aplicar técnicas para solucionarlos.
*   **Estrategias de Monetización:**
    *   **Premium:** Pagar una vez para obtener el juego completo.
    *   **Free-to-Play (F2P) con Microtransacciones:** El juego es gratis, pero se venden ítems cosméticos o ventajas.
    *   **Anuncios (Ads):** Común en juegos para móviles.
*   **El Ciclo de Publicación:** Los pasos necesarios para construir una versión final del juego y publicarla en plataformas como **Steam**, **Itch.io** o las tiendas de aplicaciones móviles.