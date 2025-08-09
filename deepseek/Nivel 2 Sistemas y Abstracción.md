# Nivel 2: Sistemas y Abstracción

**“Las herramientas que usamos dan forma a nuestro pensamiento. Aprender a crear nuestras propias herramientas de abstracción nos da el poder de pensar a una escala completamente nueva.”**

---

## Introducción: Construyendo Cajas Negras

Bienvenidos al Nivel 2. Si en el Nivel 1 aprendieron a dar instrucciones, en este nivel aprenderán a construir sus propias "máquinas" de lógica. El salto conceptual más importante que darán aquí es el de la **abstracción**.

La abstracción es el arte de ocultar la complejidad. Cuando conducen un coche, operan sobre una abstracción: un volante, pedales, una palanca de cambios. No necesitan conocer la termodinámica del motor de combustión interna para llegar a su destino. El ingeniero ha creado una "caja negra" con una interfaz simple que les permite usar un sistema increíblemente complejo.

En este nivel, aprenderán a ser esos ingenieros. La **Programación Orientada a Objetos (POO)** es el paradigma que nos permite crear nuestras propias cajas negras, nuestros propios tipos de datos complejos que modelan el mundo real. Dejarán de pensar en variables sueltas (strings, integers) y empezarán a pensar en `Usuarios`, `Productos`, `Pedidos`. Entenderán cómo su código, sus "procesos", viven dentro del gran ecosistema del **Sistema Operativo**, compitiendo por recursos como la **memoria**.

Finalmente, aprenderán a analizar la eficiencia de su código con **Big O Notation** y a comunicarse con otros sistemas a través de **APIs**, el tejido conectivo del software moderno. Este nivel es un puente: cruzarlo significa pasar de ser un codificador a ser un arquitecto de soluciones de software.

---

## Módulo 1: Programación Orientada a Objetos (POO)

La POO es un paradigma de programación que organiza el software alrededor de "objetos" en lugar de "acciones" y de "datos" en lugar de "lógica".

### 1.1. El Salto a la Abstracción: Clases y Objetos

*   **Limitaciones del Enfoque Procedural:** En el Nivel 1, escribieron código procedural. Tenían datos (variables, listas) y funciones que operaban sobre esos datos. Esto funciona para scripts pequeños, pero en sistemas grandes se vuelve caótico. Los datos y las funciones que los manipulan están separados, lo que dificulta el mantenimiento y la reutilización.

*   **Clases: Los Moldes:** Una **clase** es un molde o un plano para crear objetos. Define un conjunto de atributos (datos) y métodos (funciones) que tendrán los objetos creados a partir de ella.

*   **Objetos: Las Instancias:** Un **objeto** (también llamado instancia) es una entidad concreta creada a partir de una clase. Mientras que la clase `Coche` es el plano, un `Coche` rojo con matrícula "XYZ-123" es un objeto, y un `Coche` azul con matrícula "ABC-456" es otro objeto distinto.

```python
# Definición de la Clase (el molde)
class Coche:
    # El método __init__ es el "constructor". Se llama automáticamente al crear un objeto.
    # 'self' se refiere a la instancia específica del objeto que se está creando.
    def __init__(self, color_inicial, matricula_inicial):
        print(f"Construyendo un coche nuevo con matrícula {matricula_inicial}")
        self.color = color_inicial          # Atributo de instancia
        self.matricula = matricula_inicial  # Atributo de instancia
        self.velocidad = 0                  # Atributo de instancia

    # Definición de un Método (una función que pertenece a la clase)
    def acelerar(self, cantidad):
        self.velocidad += cantidad
        print(f"El coche {self.matricula} acelera a {self.velocidad} km/h.")

    def frenar(self, cantidad):
        self.velocidad -= cantidad
        print(f"El coche {self.matricula} frena a {self.velocidad} km/h.")

# Creación de Objetos (instancias de la clase Coche)
mi_coche = Coche(color_inicial="Rojo", matricula_inicial="XYZ-123")
tu_coche = Coche(color_inicial="Azul", matricula_inicial="ABC-456")

# Uso de los objetos
mi_coche.acelerar(50)
# >> El coche XYZ-123 acelera a 50 km/h.

tu_coche.acelerar(30)
# >> El coche ABC-456 acelera a 30 km/h.

print(f"El color de mi coche es {mi_coche.color}") # >> Rojo
```

### 1.2. Los Pilares de la POO

Estos son los principios que hacen que la POO sea tan poderosa.

*   **Encapsulamiento:** Es la idea de agrupar los datos (atributos) y los métodos que operan sobre esos datos dentro de un mismo objeto. El objeto protege sus datos del acceso exterior no autorizado. La comunicación con el objeto se realiza a través de sus métodos públicos, que actúan como una API.
    *   **Analogía:** La cápsula de un medicamento. No interactúas directamente con los químicos, sino con la cápsula que los contiene y los libera de forma controlada.

*   **Herencia:** Permite crear una nueva clase (la **clase hija**) que hereda los atributos y métodos de una clase existente (la **clase padre**). Esto promueve la reutilización del código de forma masiva.

    ```python
    # La clase padre
    class Vehiculo:
        def __init__(self, marca):
            self.marca = marca

        def moverse(self):
            print("El vehículo se está moviendo.")

    # La clase hija 'Coche' hereda de 'Vehiculo'
    class Coche(Vehiculo):
        # No necesita __init__ si no añade nuevos atributos
        pass

    # La clase hija 'Avion' también hereda de 'Vehiculo' pero añade su propio método
    class Avion(Vehiculo):
        def volar(self):
            print("El avión está volando alto.")

    mi_avion = Avion(marca="Boeing")
    mi_avion.moverse() # Heredado de Vehiculo
    mi_avion.volar()   # Propio de Avion
    ```

*   **Polimorfismo:** Significa "muchas formas". Permite que objetos de diferentes clases respondan al mismo mensaje (la misma llamada a un método) de maneras diferentes y específicas para cada clase.

    ```python
    class Gato:
        def hablar(self):
            return "Miau"

    class Perro:
        def hablar(self):
            return "Guau"

    # Esta función no necesita saber si el animal es un Gato o un Perro.
    # Simplemente confía en que cualquier objeto que reciba tendrá un método 'hablar'.
    def hacer_hablar_al_animal(animal):
        print(animal.hablar())

    garfield = Gato()
    odie = Perro()

    hacer_hablar_al_animal(garfield) # >> Miau
    hacer_hablar_al_animal(odie)     # >> Guau
    ```

---

## Módulo 2: El Sistema Operativo y el Software

### 2.1. Procesos y Gestión de Memoria

*   **¿Qué es un Proceso?:** Cuando ejecutan su programa `hola.py`, el Sistema Operativo (SO) crea un **proceso**. Un proceso es un programa en ejecución. El SO le asigna una porción de memoria y tiempo de CPU. Es el contenedor que el SO usa para gestionar y aislar las aplicaciones.

*   **Gestión de Memoria: Stack vs. Heap**
    *   **Stack (Pila):** Es una región de memoria muy rápida y de tamaño fijo, gestionada de forma muy eficiente. Aquí se almacenan las **variables locales** de las funciones y la información sobre las llamadas a funciones (quién llamó a quién). Funciona como una pila de platos (LIFO - Last-In, First-Out): la última función en ser llamada es la primera en terminar y liberar su espacio.
    *   **Heap (Montón):** Es una gran región de memoria, más lenta y flexible. Aquí es donde se almacenan los **objetos** (como las instancias de las clases que crean). La gestión de esta memoria es más compleja y es la fuente de muchos bugs si no se hace correctamente (en lenguajes como C++, Python lo gestiona automáticamente a través de un "recolector de basura").
    *   **Analogía:** El Stack es como una serie de escritorios pequeños y ordenados, uno para cada tarea rápida. El Heap es un gran almacén donde guardas cosas grandes y complejas que no caben en los escritorios.

### 2.2. El Sistema de Archivos (File System) a Fondo

El SO organiza los datos en el disco duro en una estructura jerárquica de archivos y directorios. Como desarrolladores, es crucial entender los **permisos**.

*   **Permisos (Lectura, Escritura, Ejecución):** En sistemas tipo UNIX (Linux, macOS), cada archivo tiene permisos para tres tipos de usuarios: el **dueño**, el **grupo** y **otros**. Los permisos son:
    *   `r` (read): Permiso para leer el contenido del archivo.
    *   `w` (write): Permiso para modificar el archivo.
    *   `x` (execute): Permiso para ejecutar el archivo (si es un script o programa).
    *   Pueden verlos con el comando `ls -l` en la terminal.

---

## Módulo 3: Estructuras de Datos y Algoritmos (Parte I)

### 3.1. Eficiencia y Notación Big O

No basta con que un programa funcione. Debe funcionar **eficientemente**. La notación **Big O** es el lenguaje que usamos para describir cómo escala el rendimiento de un algoritmo a medida que aumenta el tamaño de la entrada.

*   **Time Complexity (Complejidad Temporal):** ¿Cuánto más tiempo tarda un algoritmo si le damos el doble de datos?
*   **Space Complexity (Complejidad Espacial):** ¿Cuánta más memoria usa un algoritmo si le damos el doble de datos?

**Clasificaciones Comunes (de mejor a peor):**

*   **O(1) - Constante:** El tiempo de ejecución es siempre el mismo, sin importar el tamaño de la entrada. *Ejemplo: Acceder a un elemento de una lista por su índice `lista[5]`.*
*   **O(log n) - Logarítmico:** El tiempo de ejecución crece muy lentamente. Cada vez que se duplica la entrada, solo se necesita un paso adicional. *Ejemplo: La búsqueda binaria.*
*   **O(n) - Lineal:** El tiempo de ejecución crece proporcionalmente al tamaño de la entrada. Si la entrada se duplica, el tiempo se duplica. *Ejemplo: Recorrer una lista con un bucle `for`.*
*   **O(n²) - Cuadrático:** El tiempo de ejecución crece exponencialmente. Si la entrada se duplica, el tiempo se cuadruplica. Suele ocurrir con bucles anidados. *Ejemplo: Comparar cada elemento de una lista con todos los demás elementos.*

**¿Por qué es importante?** Un algoritmo O(n²) puede ser aceptable para 100 elementos, pero puede tardar horas o días para 1 millón de elementos, mientras que un algoritmo O(n) o O(log n) lo resolvería en segundos.

### 3.2. Algoritmos de Búsqueda y Ordenamiento

*   **Búsqueda Lineal:** Revisa cada elemento de una lista uno por uno hasta que encuentra el que busca. Es simple pero ineficiente. **Complejidad: O(n)**.
*   **Búsqueda Binaria:** Un algoritmo mucho más inteligente. **Requiere que la lista esté ordenada**. Compara el elemento buscado con el del medio. Si es mayor, descarta la mitad inferior de la lista. Si es menor, descarta la mitad superior. Repite el proceso con la mitad restante. **Complejidad: O(log n)**.

### 3.3. Estructuras de Datos Lineales Avanzadas

*   **Pilas (Stacks - LIFO):** Last-In, First-Out. El último elemento que entra es el primero que sale.
    *   **Analogía:** Una pila de platos. Solo puedes tomar el de arriba.
    *   **Operaciones:** `push` (añadir a la cima), `pop` (quitar de la cima).
    *   **Uso:** El historial de "atrás" de un navegador, la gestión de llamadas a funciones (el Call Stack).
*   **Colas (Queues - FIFO):** First-In, First-Out. El primer elemento que entra es el primero que sale.
    *   **Analogía:** Una cola en un supermercado.
    *   **Operaciones:** `enqueue` (añadir al final), `dequeue` (quitar del principio).
    *   **Uso:** Gestionar trabajos de impresión, procesar peticiones en un servidor web.

---

## Módulo 4: APIs y Comunicación entre Procesos

### 4.1. Introducción a las APIs

Una **API (Application Programming Interface)** es un contrato, un conjunto de reglas y herramientas que permite que diferentes aplicaciones de software se comuniquen entre sí. Es la forma en que un programa expone su funcionalidad para que otros puedan usarla sin necesidad de conocer los detalles de su implementación.

**Analogía:** El menú de un restaurante. El menú (la API) te muestra lo que puedes pedir (`GET /platos`) y cómo hacerlo (`POST /pedidos`), pero no te muestra cómo funciona la cocina (la implementación interna).

### 4.2. El Formato de Datos JSON

**JSON (JavaScript Object Notation)** es el estándar de facto para el intercambio de datos en la web. Es un formato de texto ligero y fácil de leer para los humanos, y fácil de interpretar para las máquinas. Su sintaxis es prácticamente idéntica a la de los diccionarios y listas de Python.

```json
{
  "nombre": "Nivel 2: Sistemas y Abstracción",
  "id": 201,
  "activo": true,
  "temas": ["POO", "APIs", "Big O"],
  "profesor": null
}
```

*   **Serialización:** El proceso de convertir un objeto de Python en una cadena de texto JSON para poder enviarlo a través de la red.
*   **Deserialización:** El proceso inverso: convertir una cadena de texto JSON en un objeto de Python.

### 4.3. Consumir una API Pública con `requests`

La librería `requests` es la forma más sencilla y popular de realizar peticiones HTTP en Python.

```python
import requests
import json

# 1. Realizar una petición GET a una API pública (JSONPlaceholder)
try:
    response = requests.get("https://jsonplaceholder.typicode.com/todos/1")

    # 2. Comprobar si la petición fue exitosa (código de estado 200 OK)
    response.raise_for_status() # Lanza un error si la petición falló

    # 3. Deserializar el contenido JSON de la respuesta a un diccionario de Python
    tarea = response.json()

    # 4. Usar los datos
    print(f"Título de la tarea: {tarea['title']}")
    if tarea['completed']:
        print("Estado: Completada")
    else:
        print("Estado: Pendiente")

except requests.exceptions.RequestException as e:
    print(f"Error al conectar con la API: {e}")

```

---

## Proyecto Final del Nivel 2

**Objetivo:** Aplicar los principios de POO, consumir datos de una API externa y estructurar una aplicación de forma limpia y robusta.

**Enunciado: "Explorador de la PokéAPI"**

Deberán crear una aplicación de consola que interactúe con la [PokéAPI](https://pokeapi.co/), una API pública y gratuita con información de Pokémon.

**Requisitos:**

1.  **Clase `Pokemon`:**
    *   Crear una clase `Pokemon` para modelar los datos. El constructor (`__init__`) debe aceptar el nombre o número de un Pokémon.
    *   Dentro del constructor, la clase debe realizar una petición a la PokéAPI (ej. `https://pokeapi.co/api/v2/pokemon/pikachu`) para obtener los datos de ese Pokémon.
    *   La clase debe tener **atributos** para almacenar la información relevante: `nombre`, `id`, `altura`, `peso` y una `lista de tipos` (ej. ["electric"]).
    *   La clase debe tener un **método** `mostrar_info()` que imprima en la consola toda la información del Pokémon de una manera formateada y legible.

2.  **Clase `ApiService` (Opcional, para nota extra):**
    *   Crear una clase `ApiService` que encapsule toda la lógica de comunicación con la PokéAPI. Tendría un método como `get_pokemon_data(nombre_pokemon)` que maneje la petición y la gestión de errores, y devuelva el JSON. La clase `Pokemon` usaría una instancia de esta clase.

3.  **Lógica Principal del Programa:**
    *   El programa debe pedir al usuario que introduzca el nombre de un Pokémon.
    *   Debe crear una instancia de la clase `Pokemon` con el nombre proporcionado.
    *   Debe llamar al método `mostrar_info()` del objeto creado para visualizar los datos.
    *   El programa debe ejecutarse en un bucle `while`, permitiendo al usuario buscar diferentes Pokémon hasta que decida salir (ej. escribiendo "salir").

4.  **Manejo de Errores:**
    *   El programa debe manejar elegantemente los errores. Si el usuario introduce el nombre de un Pokémon que no existe, la API devolverá un error 404. El programa debe capturar este error y mostrar un mensaje amigable como "Pokémon no encontrado. Inténtalo de nuevo."
    *   También debe manejar errores de conexión (ej. si no hay Internet).

Este proyecto evaluará su capacidad para crear abstracciones (la clase `Pokemon`), interactuar con sistemas externos (la API) y escribir código robusto y resistente a fallos.