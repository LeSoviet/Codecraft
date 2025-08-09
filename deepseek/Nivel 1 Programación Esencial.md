# Nivel 1: Programación Esencial con Python

**“Aprender a programar es aprender a pensar de una forma nueva. Es el superpoder de dar instrucciones precisas a un sirviente increíblemente rápido, pero absolutamente literal.”**

---

## Introducción: El Diálogo con la Máquina

Bienvenidos al Nivel 1. En el nivel anterior, aprendieron sobre el "cuerpo" del ordenador (hardware) y el "alma" que lo gestiona (sistema operativo). Ahora, aprenderán a **hablar** con él. La programación es el acto de escribir un conjunto de instrucciones, un **algoritmo**, en un lenguaje que tanto el humano puede escribir como la máquina puede entender y ejecutar.

Hemos elegido **Python** como su primer lenguaje por tres razones fundamentales:

1.  **Sintaxis Limpia y Legible:** Python se parece mucho al inglés, lo que permite concentrarse en la lógica del programa (el *qué* hacer) en lugar de en la complejidad de la sintaxis (el *cómo* escribirlo). Es difícil escribir código desordenado en Python.
2.  **Versatilidad Extrema:** Python es un "cuchillo suizo". Se utiliza en desarrollo web (Instagram, YouTube), ciencia de datos e inteligencia artificial (Google, NASA), automatización de sistemas, desarrollo de videojuegos y mucho más. Aprender Python abre innumerables puertas.
3.  **Comunidad y Ecosistema Gigantes:** Hay una librería de Python para casi cualquier cosa que se les ocurra, y una comunidad inmensa dispuesta a ayudar.

En este nivel, no solo aprenderán a escribir código. Aprenderán a resolver problemas, a estructurar el pensamiento lógico y a crear programas que realizan tareas útiles. Están a punto de dar su primer paso para pasar de ser consumidores de tecnología a ser **creadores** de tecnología.

---

## Módulo 1: Sintaxis y Fundamentos de Python

### 1.1. ¡Hola, Mundo! - Su Primer Programa

La tradición dicta que el primer programa en cualquier lenguaje nuevo debe hacer que el ordenador nos salude. Es un rito de iniciación.

*   **Instalación y Entorno:** Primero, deben tener instalado el **intérprete** de Python. Este es el programa que lee su código y lo traduce a instrucciones que la CPU puede ejecutar. Pueden descargarlo desde [python.org](https://python.org).
*   **Ejecución desde la Terminal:**
    1.  Abran su editor de código (VS Code).
    2.  Creen un nuevo archivo llamado `hola.py`. La extensión `.py` es crucial.
    3.  Escriban la siguiente línea de código:
        ```python
        print("¡Hola, Mundo!")
        ```
    4.  Abran la terminal integrada en VS Code y escriban:
        ```bash
        python hola.py
        ```
    5.  Presionen Enter. Deberían ver el mensaje `¡Hola, Mundo!` impreso en la pantalla. ¡Felicidades, son programadores!

*   **La Función `print()`:** `print()` es una **función**, una pieza de código predefinida que realiza una acción específica. En este caso, su trabajo es tomar lo que sea que le pongan entre los paréntesis y mostrarlo en la consola.

### 1.2. Variables y Tipos de Datos Primitivos

Un programa necesita manejar información. Una **variable** es un contenedor con un nombre donde podemos guardar esa información para usarla más tarde.

**Analogía:** Piensen en las variables como cajas de almacenamiento etiquetadas. Pueden poner algo dentro de una caja y luego referirse a ella por su etiqueta.

```python
# En esta línea, creamos una variable llamada 'saludo'
# y le asignamos el valor de texto "Hola, estudiante".
saludo = "Hola, estudiante"

# Ahora podemos usar la etiqueta 'saludo' en lugar del texto completo.
print(saludo)

# Podemos cambiar el contenido de la caja.
saludo = "Bienvenido al Nivel 1"
print(saludo)
```

Los datos que guardamos en las variables tienen diferentes **tipos**. Python necesita saber qué tipo de dato es para saber qué operaciones puede hacer con él. Los tipos básicos (primitivos) son:

*   **String (Cadena de texto):** Para texto. Se define con comillas dobles `""` o simples `''`.
    ```python
    nombre_curso = "Programación Esencial"
    ```
*   **Integer (Entero):** Para números enteros, sin decimales.
    ```python
    alumnos_inscritos = 50
    ```
*   **Float (Flotante):** Para números con decimales.
    ```python
    progreso_curso = 0.25  # Representa el 25%
    ```
*   **Boolean (Booleano):** Solo puede tener dos valores: `True` (Verdadero) o `False` (Falso). Es la base de la toma de decisiones.
    ```python
    curso_terminado = False
    ```

**Tipado Dinámico:** En Python, no necesitan declarar el tipo de una variable. Python lo infiere automáticamente cuando le asignan un valor. Esto hace que el código sea más rápido de escribir, pero requiere disciplina para no mezclar tipos de datos de forma incorrecta.

### 1.3. Operadores: Las Herramientas para Manipular Datos

*   **Operadores Aritméticos:**
    ```python
    suma = 10 + 5       # 15
    resta = 10 - 5      # 5
    multiplicacion = 10 * 5 # 50
    division = 10 / 3     # 3.333...
    division_entera = 10 // 3 # 3 (descarta el residuo)
    modulo = 10 % 3       # 1 (el resto de la división)
    potencia = 10 ** 2      # 100 (10 elevado a 2)
    ```
*   **Operadores de Comparación:** Siempre devuelven un booleano (`True` o `False`).
    ```python
    es_igual = (5 == 5)      # True
    es_distinto = (5 != 6)    # True
    es_mayor = (5 > 6)        # False
    es_menor_o_igual = (5 <= 5) # True
    ```
*   **Operadores Lógicos:** Se usan para combinar expresiones booleanas.
    ```python
    # Ejemplo: ¿Un estudiante aprueba? (necesita nota >= 5 Y asistencia >= 80%)
    nota = 7
    asistencia = 90
    aprueba = (nota >= 5) and (asistencia >= 80) # True and True -> True

    # Ejemplo: ¿Acceso permitido? (es admin O es el dueño del post)
    es_admin = False
    es_dueño = True
    acceso_permitido = es_admin or es_dueño # False or True -> True
    ```

---

## Módulo 2: Estructuras de Control

Las estructuras de control nos permiten dirigir el **flujo** de ejecución de nuestro programa. En lugar de ejecutar una línea tras otra, podemos tomar decisiones y repetir acciones.

### 2.1. Control de Flujo Condicional: `if`, `elif`, `else`

Permiten que el programa ejecute ciertos bloques de código solo si se cumple una condición.

**Analogía:** Una bifurcación en un camino. Si el clima es soleado, tomas el camino de la playa. De lo contrario, tomas el camino de la montaña.

```python
# La indentación (el espacio al principio de la línea) es CRUCIAL en Python.
# Define qué código pertenece a qué bloque.

edad = 19

if edad >= 18:
    print("Eres mayor de edad. Puedes pasar.")
    print("Disfruta la función.")
elif edad >= 13:
    print("Eres un adolescente. Necesitas permiso de un adulto.")
else:
    print("Eres menor de edad. No puedes pasar.")

print("Esta línea se ejecuta siempre, al final.")
```

### 2.2. Bucles y Repeticiones: `for` y `while`

Los bucles son una de las herramientas más potentes de la programación. Nos permiten repetir una acción múltiples veces sin tener que escribir el mismo código una y otra vez.

*   **Bucle `for`:** Se usa cuando sabemos *cuántas veces* queremos repetir una acción. Itera sobre una secuencia de elementos.

    ```python
    # Iterar sobre una lista de nombres
    estudiantes = ["Ana", "Luis", "Marta"]
    for estudiante in estudiantes:
        print(f"Bienvenido, {estudiante}!") # La 'f' antes del string permite incrustar variables

    # Iterar un número específico de veces
    for numero in range(5): # range(5) genera la secuencia: 0, 1, 2, 3, 4
        print(f"Este es el ciclo número {numero}")
    ```

*   **Bucle `while`:** Se usa cuando queremos repetir una acción *mientras* una condición sea verdadera. No sabemos de antemano cuántas veces se ejecutará.

    **Analogía:** Sigue corriendo mientras no hayas llegado a la meta.

    ```python
    # Ejemplo: Un menú interactivo que se repite hasta que el usuario elige salir.
    opcion = ""
    while opcion != "salir":
        opcion = input("Escribe 'continuar' para seguir o 'salir' para terminar: ")
        print(f"Elegiste: {opcion}")

    print("¡Hasta luego!")
    ```

*   **Control de Bucles:**
    *   `break`: Rompe el bucle inmediatamente y sale de él.
    *   `continue`: Salta a la siguiente iteración del bucle, ignorando el resto del código en la iteración actual.

---

## Módulo 3: Estructuras de Datos

Si las variables son cajas individuales, las estructuras de datos son **organizadores de cajas**. Nos permiten almacenar y gestionar colecciones de datos de manera eficiente.

### 3.1. Listas (Arrays)

Una lista es una colección **ordenada** y **mutable** (se puede cambiar) de elementos. Es la estructura de datos más común.

```python
# Las listas se crean con corchetes []
calificaciones = [10, 9, 7, 8, 9.5]

# Acceder a elementos por su índice (la posición, que empieza en 0)
primera_calificacion = calificaciones[0] # 10
tercera_calificacion = calificaciones[2] # 7

# Modificar un elemento
calificaciones[2] = 8 # La lista ahora es [10, 9, 8, 8, 9.5]

# Añadir un elemento al final
calificaciones.append(6)

# Eliminar el último elemento
calificaciones.pop()

# Obtener el número de elementos
num_calificaciones = len(calificaciones)
```

### 3.2. Diccionarios (Mapas)

Un diccionario es una colección **no ordenada** de pares **clave-valor**. Son extremadamente útiles para modelar objetos del mundo real.

**Analogía:** Un diccionario real. No buscas por la posición de la palabra (índice), buscas por la palabra misma (la clave) para obtener su definición (el valor).

```python
# Los diccionarios se crean con llaves {}
curso = {
    "nombre": "Programación Esencial",
    "nivel": 1,
    "duracion_horas": 40,
    "activo": True
}

# Acceder a un valor a través de su clave
nombre_del_curso = curso["nombre"] # "Programación Esencial"

# Añadir un nuevo par clave-valor
curso["profesor"] = "Dr. Alan Turing"

# Modificar un valor
curso["activo"] = False
```

### 3.3. Tuplas y Conjuntos

*   **Tuplas:** Son como las listas, pero **inmutables** (no se pueden cambiar una vez creadas). Se usan para datos que no deben ser modificados, como coordenadas geográficas.
    ```python
    coordenadas_origen = (0, 0)
    ```
*   **Conjuntos (Sets):** Son colecciones **no ordenadas** de elementos **únicos**. Son muy eficientes para comprobar si un elemento existe en la colección y para realizar operaciones matemáticas como uniones e intersecciones.
    ```python
    tags_post_1 = {"python", "web", "api"}
    tags_post_2 = {"python", "database", "sql"}

    # Comprobar pertenencia (muy rápido)
    if "python" in tags_post_1:
        print("El post 1 trata sobre Python.")

    # Unión: todos los tags únicos
    todos_los_tags = tags_post_1.union(tags_post_2)
    # {"python", "web", "api", "database", "sql"}

    # Intersección: tags que tienen en común
    tags_comunes = tags_post_1.intersection(tags_post_2)
    # {"python"}
    ```

---

## Módulo 4: Funciones y Modularidad

### 4.1. Funciones: El Principio DRY (Don't Repeat Yourself)

Una función es un bloque de código reutilizable que realiza una tarea específica. Nos permite empaquetar lógica compleja bajo un nombre simple.

**Analogía:** Una función es como una herramienta especializada. En lugar de construir un martillo cada vez que necesitas clavar un clavo, simplemente tomas el martillo (llamas a la función) y lo usas.

```python
# Definición de la función
def calcular_promedio(lista_de_numeros):
    suma_total = sum(lista_de_numeros)
    cantidad = len(lista_de_numeros)
    promedio = suma_total / cantidad
    return promedio # Devuelve el resultado

# Uso (llamada) de la función
calificaciones_ana = [10, 9, 8, 10]
promedio_ana = calcular_promedio(calificaciones_ana)
print(f"El promedio de Ana es: {promedio_ana}")

calificaciones_luis = [7, 8, 6, 9]
promedio_luis = calcular_promedio(calificaciones_luis)
print(f"El promedio de Luis es: {promedio_luis}")
```

*   **Parámetros:** Son las variables que la función recibe como entrada (ej. `lista_de_numeros`).
*   **`return`:** Es la palabra clave que especifica qué valor debe devolver la función como salida.

### 4.2. Alcance (Scope) de las Variables

El alcance se refiere a dónde es accesible una variable.

*   **Variables Locales:** Se definen *dentro* de una función. Solo existen y pueden ser usadas dentro de esa función.
*   **Variables Globales:** Se definen *fuera* de cualquier función. Pueden ser accedidas (leídas) desde cualquier parte del código. (¡Es una mala práctica modificarlas desde dentro de una función!).

### 4.3. Módulos y Paquetes

A medida que los programas crecen, es insostenible mantener todo el código en un solo archivo. Los **módulos** son simplemente archivos de Python (`.py`) que contienen funciones y variables. Podemos **importar** el código de un módulo en otro para reutilizarlo.

```python
# archivo: mi_calculadora.py
def sumar(a, b):
    return a + b

# archivo: programa_principal.py
import mi_calculadora

resultado = mi_calculadora.sumar(5, 3)
print(resultado) # 8
```

La **Librería Estándar de Python** es una colección de módulos que vienen incluidos con Python y que ofrecen herramientas para tareas comunes (matemáticas con el módulo `math`, números aleatorios con `random`, etc.).

---

## Módulo 5: Manejo de Errores y Archivos

### 5.1. Gestión de Errores (Excepciones)

Los errores ocurren. Un usuario puede introducir texto donde se esperaba un número, o un archivo que intentamos leer puede no existir. Si no manejamos estos errores, nuestro programa se detendrá bruscamente (crasheará).

El bloque `try...except` nos permite "intentar" ejecutar un código que podría fallar, y "capturar" el error si ocurre, para manejarlo de forma elegante.

```python
try:
    numero_str = input("Introduce un número: ")
    numero_int = int(numero_str) # Esta línea puede fallar si el usuario no introduce un número
    resultado = 10 / numero_int # Esta línea puede fallar si el usuario introduce 0
    print(f"10 dividido por tu número es: {resultado}")
except ValueError:
    print("Error: Debes introducir un número válido.")
except ZeroDivisionError:
    print("Error: No se puede dividir por cero.")
except Exception as e: # Captura cualquier otro error
    print(f"Ocurrió un error inesperado: {e}")
```

### 5.2. Lectura y Escritura de Archivos

Los programas a menudo necesitan leer datos de archivos o guardar sus resultados en ellos para que la información persista.

```python
# Escribir en un archivo (sobrescribe el contenido si ya existe)
with open("lista_compras.txt", "w") as archivo:
    archivo.write("Manzanas\n")
    archivo.write("Leche\n")
    archivo.write("Pan\n")

# Leer de un archivo
with open("lista_compras.txt", "r") as archivo:
    contenido = archivo.read()
    print(contenido)

# Añadir a un archivo (append)
with open("lista_compras.txt", "a") as archivo:
    archivo.write("Huevos\n")
```
La sintaxis `with open(...)` es la forma recomendada porque se encarga de cerrar el archivo automáticamente, incluso si ocurren errores.

---

## Proyecto Final del Nivel 1

**Objetivo:** Aplicar todos los conceptos aprendidos (variables, estructuras de control, listas, diccionarios, funciones, manejo de archivos) para crear una aplicación de consola completa y funcional.

**Enunciado: "Gestor de Tareas (To-Do List) en la Terminal"**

Deberán desarrollar una aplicación de terminal que permita a un usuario gestionar su lista de tareas. La aplicación debe cumplir con los siguientes requisitos:

1.  **Estructura de Datos:** Cada tarea debe ser un **diccionario** con las siguientes claves:
    *   `descripcion` (string): El texto de la tarea.
    *   `completada` (boolean): `True` si la tarea está hecha, `False` si no.
    La lista completa de tareas será una **lista de estos diccionarios**.

2.  **Funcionalidad (Menú Principal):** Al iniciar, el programa mostrará un menú con las siguientes opciones:
    1.  Ver todas las tareas
    2.  Añadir una tarea
    3.  Marcar una tarea como completada
    4.  Eliminar una tarea
    5.  Guardar y Salir

3.  **Lógica de las Funciones:**
    *   **Ver tareas:** Debe mostrar la lista de tareas, indicando claramente si están completadas o pendientes. Por ejemplo: `[X] Comprar leche` o `[ ] Estudiar Python`.
    *   **Añadir tarea:** Debe pedir al usuario la descripción de la nueva tarea y añadirla a la lista (marcada como no completada por defecto).
    *   **Marcar como completada:** Debe mostrar la lista de tareas pendientes con un número y pedir al usuario que elija cuál marcar.
    *   **Eliminar tarea:** Similar a la anterior, pero para borrar una tarea de la lista.

4.  **Persistencia de Datos:**
    *   Al iniciar, el programa debe intentar **cargar** una lista de tareas desde un archivo de texto (ej. `tareas.txt`). Si el archivo no existe, debe empezar con una lista vacía.
    *   Cuando el usuario elige "Guardar y Salir", el programa debe **guardar** el estado actual de la lista de tareas en el archivo `tareas.txt` antes de terminar. (Sugerencia: investiguen cómo guardar y cargar estructuras de datos complejas como listas de diccionarios usando el módulo `json` de Python).

5.  **Estructura del Código:** El código debe estar organizado en **funciones** claras y con un propósito único (ej. `mostrar_menu()`, `añadir_tarea()`, `guardar_tareas()`, etc.).