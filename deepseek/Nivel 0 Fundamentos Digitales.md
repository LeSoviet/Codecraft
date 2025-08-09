# Nivel 0: Fundamentos Digitales

**“No puedes pintar una obra maestra sin antes entender la naturaleza de tu lienzo y tus pinceles.”**

---

## Introducción: El Propósito de la Cátedra

Bienvenidos al Nivel 0, el punto de partida de su viaje en la ingeniería de software. El objetivo de esta cátedra no es simplemente listar componentes o memorizar acrónimos. Es **construir el mapa mental fundamental** sobre el cual se asentará todo el conocimiento futuro. Un programador que no entiende la máquina sobre la que opera es como un arquitecto que no entiende las propiedades de los materiales con los que construye. Está limitado a seguir planos, incapaz de innovar o de resolver problemas desde la raíz.

En este nivel, desmitificaremos la "magia" de la tecnología. Aprenderán a ver un ordenador no como una caja negra, sino como un sistema lógico y comprensible de componentes que trabajan en armonía. Entenderán que Internet no es una "nube", sino una infraestructura física y lógica con reglas bien definidas. Y lo más importante, comenzarán a cultivar el **pensamiento computacional**, el superpoder que les permitirá traducir problemas del mundo real al lenguaje de las máquinas.

Al finalizar este nivel, compartirán un lenguaje común y una base sólida que les distinguirá y les preparará para el éxito en los niveles superiores.

---

## Módulo 1: Alfabetización y Arquitectura Computacional

### 1.1. Historia de la Computación: De Engranajes a Transistores

Para entender el presente, debemos mirar al pasado. La computación no nació con los ordenadores personales. Es la culminación de milenios de esfuerzo humano por mecanizar el pensamiento lógico.

*   **El Ábaco (c. 2700 a.C.):** La primera herramienta para externalizar el cálculo. Su genialidad reside en representar números con posiciones físicas, un precursor del sistema binario.
*   **La Máquina Analítica de Charles Babbage (c. 1837):** Un diseño visionario que, aunque nunca se construyó en su época, contenía todos los elementos de un ordenador moderno: una unidad de procesamiento (el "molino"), una memoria (el "almacén"), y un sistema de entrada/salida basado en tarjetas perforadas. Ada Lovelace, al escribir algoritmos para esta máquina teórica, se convirtió en la primera programadora de la historia.
*   **El Salto Electrónico (década de 1940):** La invención del **transistor** fue el catalizador de la revolución digital. Reemplazó los frágiles y enormes tubos de vacío, permitiendo crear máquinas más pequeñas, rápidas, baratas y fiables. Esto dio lugar a las "generaciones" de computadoras, cada una marcada por una miniaturización y un aumento de potencia exponenciales.
*   **La Ley de Moore:** Gordon Moore, cofundador de Intel, observó en 1965 que el número de transistores en un microchip se duplicaba aproximadamente cada dos años. Esta predicción ha sido el motor de la industria tecnológica durante medio siglo, impulsando la increíble velocidad del progreso.

### 1.2. Anatomía de un Ordenador Moderno (Hardware)

Todo ordenador, desde un smartphone hasta un supercomputador, sigue la misma arquitectura básica (Arquitectura de Von Neumann).

*   **CPU (Unidad Central de Procesamiento) - El Cerebro:**
    *   **Función:** Ejecuta instrucciones. Realiza las operaciones aritméticas (sumar, restar) y lógicas (comparar si algo es verdadero o falso) que constituyen la base de cualquier programa.
    *   **Analogía:** Imaginen un chef increíblemente rápido en una cocina. No decide qué cocinar, simplemente ejecuta las recetas (instrucciones) que le llegan, paso a paso, a una velocidad vertiginosa.
    *   **Componentes Clave:** La ALU (Unidad Aritmético-Lógica) realiza los cálculos, y la Unidad de Control dirige el flujo de operaciones.
    *   **Métrica Clave:** La velocidad se mide en Gigahercios (GHz), que representa miles de millones de ciclos de reloj (oportunidades para ejecutar una instrucción) por segundo.

*   **RAM (Memoria de Acceso Aleatorio) - La Mesa de Trabajo:**
    *   **Función:** Almacena la información que la CPU necesita en el momento: el sistema operativo, los programas que estás usando, los datos con los que trabajas. Es una memoria **volátil**, lo que significa que su contenido se borra cuando se apaga el ordenador.
    *   **Analogía:** Es la mesa de trabajo del chef (la CPU). Mientras más grande y ordenada sea la mesa, más ingredientes y herramientas podrá tener a mano para trabajar de forma eficiente. Si la mesa es pequeña (poca RAM), el chef tendrá que ir constantemente al almacén (disco duro) a buscar cosas, ralentizando todo el proceso.
    *   **Métrica Clave:** Se mide en Gigabytes (GB).

*   **Almacenamiento (Disco Duro / SSD) - El Almacén:**
    *   **Función:** Es la memoria a largo plazo, **no volátil**. Aquí se guardan el sistema operativo, los programas, tus documentos, fotos y todo lo demás de forma permanente.
    *   **Tipos:**
        *   **HDD (Hard Disk Drive):** Discos magnéticos giratorios. Más baratos, pero mucho más lentos.
        *   **SSD (Solid-State Drive):** Usa chips de memoria flash (sin partes móviles). Es drásticamente más rápido, silencioso y fiable. La diferencia en el rendimiento de un sistema con SSD es abismal.

*   **Periféricos (Entrada/Salida):**
    *   Son los sentidos y la voz del ordenador.
    *   **Entrada:** Teclado, ratón, micrófono, cámara web. Permiten que el usuario introduzca información en el sistema.
    *   **Salida:** Monitor, altavoces, impresora. Permiten que el sistema presente información al usuario.

### 1.3. El Sistema Operativo (SO) - El Director de Orquesta

*   **Función:** Es el software fundamental que gestiona todos los recursos de hardware y software del ordenador. Sin un SO, el ordenador sería una colección inútil de circuitos.
*   **Analogía:** Si la CPU es el chef y la RAM es la mesa de trabajo, el SO es el director del restaurante. Decide qué recetas (programas) se cocinan, cuándo, cuántos recursos (RAM, tiempo de CPU) se asignan a cada una, y cómo se presentan los platos al cliente (interfaz de usuario).
*   **Tareas Clave:**
    *   **Gestión de Procesos:** Decide qué programa usa la CPU en cada momento.
    *   **Gestión de Memoria:** Asigna porciones de RAM a cada programa.
    *   **Gestión de Archivos:** Organiza los datos en el disco duro en una estructura de carpetas y archivos.
    *   **Interfaz de Usuario:** Proporciona el entorno con el que interactuamos (ya sea un escritorio gráfico como Windows o macOS, o una línea de comandos).

*   **La Línea de Comandos (CLI - Command-Line Interface):**
    *   Es una forma de interactuar con el ordenador usando comandos de texto en lugar de un ratón. Aunque intimida al principio, es inmensamente más potente, rápida y automatizable para un desarrollador.
    *   **Comandos Esenciales (Práctica Obligatoria):**
        *   `pwd` (print working directory): ¿Dónde estoy?
        *   `ls` (list): ¿Qué hay aquí? (En Windows: `dir`)
        *   `cd <directorio>` (change directory): Muévete a otra carpeta.
        *   `mkdir <nombre>` (make directory): Crea una nueva carpeta.

---

## Módulo 2: Redes e Internet

### 2.1. Fundamentos de Internet: De Cables a la Nube

Internet no es una entidad etérea. Es una gigantesca red de ordenadores interconectados físicamente mediante cables de fibra óptica submarinos, satélites y redes locales.

*   **El Modelo Cliente-Servidor:** Es la base de casi todo lo que hacemos en la web.
    *   **Servidor:** Un ordenador potente, siempre encendido y conectado a Internet, cuya única función es "servir" datos cuando se los piden (ej. una página web, un vídeo, los datos de una API).
    *   **Cliente:** Tu ordenador, tu teléfono. Es el que "pide" los datos al servidor.
    *   **Analogía:** Un restaurante. El servidor (camarero) toma tu pedido (petición) y lo lleva a la cocina (servidor web). La cocina prepara el plato (datos) y el camarero te lo trae (respuesta).

*   **Protocolos - El Lenguaje de Internet:** Son las reglas que permiten que ordenadores de diferentes tipos y marcas se entiendan entre sí.
    *   **IP (Internet Protocol):** Se encarga del direccionamiento. Cada dispositivo conectado a Internet tiene una **dirección IP** única (ej. `172.217.16.14`), que es como la dirección postal de tu casa en la red.
    *   **TCP (Transmission Control Protocol):** Se encarga de la fiabilidad. Cuando envías datos (ej. un email), TCP los divide en pequeños **paquetes**, los numera, los envía y se asegura de que todos lleguen al destino en el orden correcto y sin errores. Si un paquete se pierde, lo pide de nuevo.
    *   **DNS (Domain Name System) - La Agenda de Teléfonos de Internet:** Nadie recuerda direcciones IP. Recordamos nombres como `google.com`. Cuando escribes un nombre de dominio en tu navegador, el sistema DNS lo traduce a la dirección IP correspondiente para que el cliente sepa a qué servidor debe hacer la petición.
    *   **HTTP/HTTPS (HyperText Transfer Protocol / Secure):** Es el protocolo específico para la web. Define los tipos de mensajes que un cliente puede enviar (ej. `GET` para pedir una página, `POST` para enviar datos de un formulario) y cómo el servidor debe responder. `HTTPS` añade una capa de encriptación (SSL/TLS) para que la comunicación sea segura y privada.

### 2.2. La World Wide Web (WWW)

La Web es una de las muchas aplicaciones que corren sobre la infraestructura de Internet (otras son el email, los juegos online, etc.). Es un sistema de documentos de hipertexto (páginas web) interconectados, accesibles a través de Internet.

*   **Anatomía de una URL (Uniform Resource Locator):** `https://www.ejemplo.com:443/camino/al/recurso?param=1#seccion`
    *   `https`: El protocolo.
    *   `www.ejemplo.com`: El dominio (que el DNS traducirá a una IP).
    *   `:443`: El puerto (un canal específico en el servidor; 443 es el estándar para HTTPS).
    *   `/camino/al/recurso`: La ruta al archivo o dato específico en el servidor.
    *   `?param=1`: Parámetros de la petición (información adicional).
    *   `#seccion`: Un ancla para ir a una parte específica de la página.

### 2.3. Seguridad Digital Esencial

En un mundo conectado, la seguridad no es opcional.
*   **Phishing:** Intentos de engañarte para que reveles información sensible (contraseñas, datos bancarios) haciéndose pasar por una entidad de confianza (ej. un email falso de tu banco).
*   **Malware (Software Malicioso):** Cualquier software diseñado para dañar tu sistema (virus, spyware, ransomware).
*   **Gestión de Contraseñas:**
    *   **Nunca reutilices contraseñas.**
    *   Usa contraseñas largas y complejas (frases son mejores que palabras).
    *   **Utiliza un gestor de contraseñas** (Bitwarden, 1Password). Es la única forma viable de seguir las dos primeras reglas.
    *   Activa la **Autenticación de Dos Factores (2FA)** siempre que sea posible.

---

## Módulo 3: Lógica y Pensamiento Computacional

### 3.1. El Arte de Resolver Problemas: Algoritmos

Un algoritmo es simplemente una **secuencia finita y ordenada de pasos para resolver un problema específico**. No es un concepto informático, es un concepto humano. Una receta de cocina es un algoritmo. Las instrucciones para montar un mueble de IKEA son un algoritmo.

*   **Pseudocódigo:** Es una forma de escribir un algoritmo usando un lenguaje simple, parecido al humano, antes de traducirlo a un lenguaje de programación real. Ayuda a centrarse en la lógica sin preocuparse por la sintaxis.

    *Ejemplo: Algoritmo para saber si un número es par o impar*
    ```
    INICIO
      PEDIR un número al usuario.
      GUARDAR el número en una variable 'numero'.
      SI el resto de dividir 'numero' entre 2 es igual a 0 ENTONCES
        ESCRIBIR "El número es par".
      SI NO
        ESCRIBIR "El número es impar".
      FIN SI
    FIN
    ```

*   **Diagramas de Flujo:** Son la representación gráfica de un algoritmo. Usan símbolos estándar para representar acciones, decisiones y el flujo de control.

### 3.2. Pilares del Pensamiento Computacional

*   **Descomposición:** Abordar un problema grande y complejo dividiéndolo en sub-problemas más pequeños y manejables. *Ejemplo: "Crear una web" se descompone en "diseñar la interfaz", "programar el login", "crear la base de datos", etc.*
*   **Reconocimiento de Patrones:** Identificar similitudes o tendencias en los sub-problemas. *Ejemplo: "El login de usuario y el login de administrador son muy parecidos. Puedo reutilizar parte de la lógica."*
*   **Abstracción:** Ignorar los detalles irrelevantes y centrarse en la información y las operaciones de alto nivel. *Ejemplo: Para conducir un coche, no necesitas saber cómo funciona el motor de combustión interna. Solo necesitas saber usar el volante, los pedales y la palanca de cambios (la interfaz). La complejidad está abstraída.*

### 3.3. Lógica y Sistemas Numéricos

*   **Sistema Binario:** Los ordenadores no entienden de letras o números decimales. Solo entienden dos estados: encendido (1) y apagado (0). Todo lo que ves en tu pantalla (texto, imágenes, vídeos) está representado en última instancia por gigantescas secuencias de unos y ceros.
*   **Lógica Booleana:** Creada por George Boole, es el álgebra de la verdad. Se basa en tres operadores fundamentales que son la base de la toma de decisiones en todos los programas:
    *   `AND` (Y): `(condición1 AND condición2)` es verdadero solo si **ambas** condiciones son verdaderas.
    *   `OR` (O): `(condición1 OR condición2)` es verdadero si **al menos una** de las condiciones es verdadera.
    *   `NOT` (NO): `(NOT condición1)` invierte el valor de verdad de la condición.

---

## Módulo 4: Herramientas del Desarrollador Moderno

### 4.1. Control de Versiones con Git y GitHub

*   **¿Qué es Git?:** Es un sistema de control de versiones distribuido.
    *   **Control de Versiones:** Es como un "guardar partida" superpoderoso para tu código. Te permite guardar instantáneas (llamadas **commits**) de tu proyecto a medida que avanzas. Si cometes un error, puedes "cargar una partida anterior" y volver a un estado en el que todo funcionaba.
    *   **Distribuido:** Cada desarrollador tiene una copia completa del historial del proyecto en su máquina local.
*   **¿Qué es GitHub (o GitLab/Bitbucket)?:** Es una plataforma web que aloja repositorios de Git. Es el lugar centralizado donde el equipo sincroniza su trabajo. Es también tu portafolio como desarrollador.
*   **Flujo de Trabajo Básico:**
    1.  **Commit:** Guardas un cambio significativo en tu historial local.
    2.  **Push:** Subes tus commits al repositorio remoto (GitHub).
    3.  **Pull:** Bajas los commits de otros del repositorio remoto a tu máquina local.
    4.  **Branch (Rama):** Creas una línea de desarrollo paralela para trabajar en una nueva funcionalidad sin afectar la versión principal y estable del código (la rama `main` o `master`).

### 4.2. El Entorno de Trabajo (Setup)

*   **Editor de Código vs. IDE:**
    *   **Editor de Código (ej. Visual Studio Code, Sublime Text):** Un editor de texto ligero y rápido con superpoderes (resaltado de sintaxis, autocompletado, etc.). Es altamente personalizable con extensiones.
    *   **IDE (Entorno de Desarrollo Integrado, ej. IntelliJ IDEA, Visual Studio):** Un programa mucho más pesado que incluye todo lo necesario para un lenguaje o ecosistema específico (editor, depurador, compilador, etc.).
*   **Visual Studio Code (VS Code):** Se ha convertido en el estándar de facto por su balance perfecto entre ligereza, potencia y un ecosistema masivo de extensiones.
*   **La Terminal Integrada:** Usar la terminal directamente dentro de tu editor de código agiliza enormemente el flujo de trabajo, ya que no necesitas cambiar de ventana para ejecutar comandos de Git, instalar dependencias o correr tu programa.

---

## Proyecto Final del Nivel 0

**Objetivo:** Demostrar la asimilación de los conceptos fundamentales de hardware, redes y herramientas de desarrollo.

**Enunciado:**

1.  **Crea una cuenta en GitHub.**
2.  **Crea un nuevo repositorio público llamado `fundamentos-digitales`.**
3.  **Clona (copia) este repositorio en tu ordenador local usando Git.**
4.  **Dentro del repositorio, crea un archivo llamado `README.md`.** El `.md` indica que es un archivo Markdown, un lenguaje de formato de texto simple que permite crear documentos bien estructurados.
5.  **Edita el archivo `README.md` y, usando formato Markdown, redacta un documento que contenga:**
    *   **Sección 1: "Mi Ordenador".** Describe los componentes principales de tu propio ordenador (CPU, RAM, Almacenamiento). Investiga tus componentes específicos y explica brevemente su función.
    *   **Sección 2: "Anatomía de una Petición Web".** Explica, con tus propias palabras y paso a paso, qué ocurre desde que escribes `https://www.google.com` en tu navegador y presionas Enter, hasta que la página de búsqueda aparece en tu pantalla. Debes mencionar y explicar el rol de: Cliente, Navegador, DNS, Servidor, Dirección IP, HTTP/HTTPS.
6.  **Realiza al menos 3 commits significativos** a medida que avanzas en la redacción del documento (ej. "Commit 1: Estructura inicial del README", "Commit 2: Completo sección Mi Ordenador", "Commit 3: Finalizo explicación de petición web").
7.  **Haz push de tus commits a tu repositorio en GitHub.**
8.  **Entrega la URL de tu repositorio de GitHub como proyecto finalizado.**

Este proyecto no solo evalúa tu comprensión teórica, sino también tu habilidad para utilizar las herramientas profesionales (Git, GitHub, Markdown) que serán la base de tu carrera.