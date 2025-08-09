export interface CourseModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  type: 'theory' | 'practice' | 'project';
  content: string;
  tasks?: Task[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: string;
  code?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  modules: CourseModule[];
}

export const programmingRoadmap: Course[] = [
  {
    id: "fundamentals-essential",
    title: "Fundamentos de Programación - Esencial",
    description: "Las bases esenciales que todo programador debe conocer",
    level: "beginner",
    duration: "4 semanas",
    modules: [
      {
        id: "intro-programming",
        title: "¿Qué es la Programación?",
        description: "Conceptos básicos y metodología de resolución de problemas",
        duration: "3 días",
        type: "theory",
        content: `# ¿Qué es la Programación?

## Introducción
La programación es el arte de crear instrucciones para que una computadora resuelva problemas específicos. Es como escribir una receta muy detallada que la máquina puede seguir paso a paso.

## Conceptos Fundamentales

### 1. Algoritmos
Un algoritmo es una secuencia lógica de pasos para resolver un problema.

**Ejemplo real:** Hacer café
1. Llenar la cafetera con agua
2. Agregar café molido al filtro
3. Encender la cafetera
4. Esperar a que termine
5. Servir el café

### 2. Variables
Las variables son contenedores que almacenan información que puede cambiar.

**Analogía:** Imagina cajas etiquetadas donde guardas diferentes cosas:
- Caja "nombre" → "Juan"
- Caja "edad" → 25
- Caja "dinero" → 100

### 3. Tipos de Datos
- **Números:** 42, 3.14
- **Texto:** "Hola mundo"
- **Verdadero/Falso:** true, false

### 4. Estructuras de Control

#### Condicionales (if/else)
"Si llueve, lleva paraguas, sino, lleva gafas de sol"

#### Bucles (loops)
"Repetir hasta que termines toda la tarea"

## Tu Primer Desafío Mental
Antes de tocar código, practiquemos el pensamiento algorítmico:

**Problema:** Escribir un algoritmo para cruzar la calle de forma segura.

### Solución:
1. Llegar a la esquina
2. Mirar hacia ambos lados
3. ¿Vienen autos? 
   - Si → Esperar
   - No → Continuar al paso 4
4. Cruzar la calle
5. ¿Llegaste al otro lado?
   - No → Volver al paso 4
   - Sí → ¡Misión cumplida!

## Metodología de Resolución de Problemas

1. **Entender el problema:** ¿Qué necesito resolver?
2. **Planificar:** ¿Cuáles son los pasos?
3. **Dividir:** ¿Puedo hacer partes más pequeñas?
4. **Implementar:** Escribir el código
5. **Probar:** ¿Funciona correctamente?
6. **Refinar:** ¿Puedo mejorarlo?

## Ejercicio Práctico
Diseña un algoritmo para:
- Preparar un sándwich
- Encontrar el número más grande en una lista
- Determinar si una persona puede votar (mayor de 18)

¡Recuerda: Programar es pensar lógicamente antes que escribir código!`
      },
      {
        id: "variables-data",
        title: "Variables y Tipos de Datos",
        description: "Manejo de información en programación",
        duration: "2 días",
        type: "practice",
        content: `# Variables y Tipos de Datos

## ¿Qué son las Variables?

Las variables son espacios en la memoria donde almacenamos información que nuestro programa puede usar y modificar.

### Analogía del Almacén
Imagina un almacén con estantes etiquetados:
- Estante "nombreUsuario" → contiene "Ana"
- Estante "puntaje" → contiene 1500
- Estante "estaLogueado" → contiene true

## Tipos de Datos Principales

### 1. Números (Numbers)
\`\`\`javascript
let edad = 25;           // Número entero
let precio = 19.99;      // Número decimal
let temperatura = -5;    // Número negativo
\`\`\`

### 2. Texto (Strings)
\`\`\`javascript
let nombre = "María";
let mensaje = 'Hola mundo';
let frase = \`Bienvenido \${nombre}\`;  // Template literal
\`\`\`

### 3. Booleanos (Boolean)
\`\`\`javascript
let esMayorDeEdad = true;
let estaLloviendo = false;
\`\`\`

### 4. Arrays (Listas)
\`\`\`javascript
let frutas = ["manzana", "banana", "naranja"];
let numeros = [1, 2, 3, 4, 5];
\`\`\`

### 5. Objetos (Objects)
\`\`\`javascript
let persona = {
  nombre: "Carlos",
  edad: 30,
  esProgramador: true
};
\`\`\`

## Declaración de Variables

### var, let, const
\`\`\`javascript
var nombre = "Juan";        // Forma antigua (evitar)
let edad = 25;              // Variable que puede cambiar
const PI = 3.14159;         // Constante (no cambia)
\`\`\`

## Operaciones con Variables

### Aritméticas
\`\`\`javascript
let a = 10;
let b = 5;

let suma = a + b;       // 15
let resta = a - b;      // 5
let producto = a * b;   // 50
let division = a / b;   // 2
let resto = a % b;      // 0
\`\`\`

### Concatenación de Strings
\`\`\`javascript
let nombre = "Ana";
let apellido = "García";
let nombreCompleto = nombre + " " + apellido;  // "Ana García"

// Forma moderna con template literals
let saludo = \`Hola \${nombre} \${apellido}!\`;
\`\`\`

## Ejercicios Prácticos

### Ejercicio 1: Calculadora de Propina
\`\`\`javascript
// Calcula la propina del 15% sobre una cuenta
let cuentaRestaurante = 50;
let porcentajePropina = 0.15;
let propina = cuentaRestaurante * porcentajePropina;
let total = cuentaRestaurante + propina;

console.log(\`Cuenta: $\${cuentaRestaurante}\`);
console.log(\`Propina: $\${propina}\`);
console.log(\`Total: $\${total}\`);
\`\`\`

### Ejercicio 2: Información Personal
\`\`\`javascript
// Crea un objeto con tu información
let miPerfil = {
  nombre: "Tu Nombre",
  edad: 0,
  ciudadNatal: "Tu Ciudad",
  lenguajesFavoritos: ["JavaScript", "Python"],
  estaAprendiendo: true
};

console.log(\`Hola, soy \${miPerfil.nombre} y tengo \${miPerfil.edad} años\`);
\`\`\`

## Buenas Prácticas

1. **Nombres descriptivos:** \`edad\` es mejor que \`x\`
2. **camelCase:** \`nombreCompleto\` en lugar de \`nombre_completo\`
3. **Constantes en MAYÚSCULAS:** \`const PI = 3.14159\`
4. **Inicializar variables:** No dejar variables sin valor inicial

## Desafío Final
Crea un programa que:
1. Almacene información de 3 productos (nombre, precio, stock)
2. Calcule el valor total del inventario
3. Determine qué productos están agotados (stock = 0)
4. Muestre un resumen en consola

¡Experimenta con diferentes tipos de datos y ve cómo interactúan entre sí!`
      }
    ]
  },
  {
    id: "fundamentals-intermediate",
    title: "Fundamentos de Programación - Intermedio",
    description: "Conceptos avanzados de programación y estructuras de datos",
    level: "intermediate",
    duration: "6 semanas",
    modules: [
      {
        id: "algorithms-data-structures",
        title: "Algoritmos y Estructuras de Datos",
        description: "Fundamentos de algoritmos eficientes y estructuras de datos",
        duration: "2 semanas",
        type: "theory",
        content: `# Algoritmos y Estructuras de Datos

## ¿Por qué son importantes?

Los algoritmos y estructuras de datos son el corazón de la programación eficiente. Te permiten:
- Resolver problemas complejos de manera sistemática
- Escribir código más rápido y eficiente
- Prepararte para entrevistas técnicas
- Entender cómo funcionan las tecnologías que usas

## Complejidad Algorítmica (Big O)

### Notación Big O
Mide qué tan rápido crece el tiempo de ejecución con el tamaño de entrada.

**Complejidades comunes:**
- O(1) - Constante: Acceso a array por índice
- O(log n) - Logarítmica: Búsqueda binaria
- O(n) - Lineal: Recorrer un array
- O(n log n) - Linearítmica: Merge sort
- O(n²) - Cuadrática: Bubble sort
- O(2^n) - Exponencial: Fibonacci recursivo

\`\`\`javascript
// O(1) - Tiempo constante
function obtenerPrimero(array) {
    return array[0];
}

// O(n) - Tiempo lineal
function buscarElemento(array, elemento) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === elemento) {
            return i;
        }
    }
    return -1;
}

// O(log n) - Búsqueda binaria
function busquedaBinaria(array, objetivo) {
    let izquierda = 0;
    let derecha = array.length - 1;
    
    while (izquierda <= derecha) {
        let medio = Math.floor((izquierda + derecha) / 2);
        
        if (array[medio] === objetivo) {
            return medio;
        } else if (array[medio] < objetivo) {
            izquierda = medio + 1;
        } else {
            derecha = medio - 1;
        }
    }
    
    return -1;
}
\`\`\`

## Estructuras de Datos Fundamentales

### 1. Arrays (Arreglos)
\`\`\`javascript
// Operaciones básicas
let numeros = [1, 2, 3, 4, 5];

// Acceso: O(1)
console.log(numeros[2]); // 3

// Inserción al final: O(1)
numeros.push(6);

// Inserción al inicio: O(n)
numeros.unshift(0);

// Búsqueda: O(n)
let indice = numeros.indexOf(3);

// Eliminación: O(n)
numeros.splice(2, 1);
\`\`\`

### 2. Listas Enlazadas
\`\`\`javascript
class Nodo {
    constructor(dato) {
        this.dato = dato;
        this.siguiente = null;
    }
}

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.tamaño = 0;
    }
    
    // Insertar al inicio: O(1)
    insertarAlInicio(dato) {
        let nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = this.cabeza;
        this.cabeza = nuevoNodo;
        this.tamaño++;
    }
    
    // Buscar: O(n)
    buscar(dato) {
        let actual = this.cabeza;
        let indice = 0;
        
        while (actual) {
            if (actual.dato === dato) {
                return indice;
            }
            actual = actual.siguiente;
            indice++;
        }
        
        return -1;
    }
    
    // Eliminar: O(n)
    eliminar(dato) {
        if (!this.cabeza) return false;
        
        if (this.cabeza.dato === dato) {
            this.cabeza = this.cabeza.siguiente;
            this.tamaño--;
            return true;
        }
        
        let actual = this.cabeza;
        while (actual.siguiente) {
            if (actual.siguiente.dato === dato) {
                actual.siguiente = actual.siguiente.siguiente;
                this.tamaño--;
                return true;
            }
            actual = actual.siguiente;
        }
        
        return false;
    }
}
\`\`\`

### 3. Pilas (Stacks)
\`\`\`javascript
class Pila {
    constructor() {
        this.elementos = [];
    }
    
    // Agregar elemento: O(1)
    push(elemento) {
        this.elementos.push(elemento);
    }
    
    // Quitar elemento: O(1)
    pop() {
        if (this.estaVacia()) {
            return null;
        }
        return this.elementos.pop();
    }
    
    // Ver el tope: O(1)
    peek() {
        if (this.estaVacia()) {
            return null;
        }
        return this.elementos[this.elementos.length - 1];
    }
    
    estaVacia() {
        return this.elementos.length === 0;
    }
}

// Ejemplo: Validar paréntesis balanceados
function parentesisBalanceados(cadena) {
    let pila = new Pila();
    let pares = { '(': ')', '[': ']', '{': '}' };
    
    for (let char of cadena) {
        if (char in pares) {
            pila.push(char);
        } else if (Object.values(pares).includes(char)) {
            if (pila.estaVacia() || pares[pila.pop()] !== char) {
                return false;
            }
        }
    }
    
    return pila.estaVacia();
}
\`\`\`

### 4. Colas (Queues)
\`\`\`javascript
class Cola {
    constructor() {
        this.elementos = [];
    }
    
    // Agregar al final: O(1)
    enqueue(elemento) {
        this.elementos.push(elemento);
    }
    
    // Quitar del inicio: O(n) con array, O(1) con lista enlazada
    dequeue() {
        if (this.estaVacia()) {
            return null;
        }
        return this.elementos.shift();
    }
    
    // Ver el frente: O(1)
    front() {
        if (this.estaVacia()) {
            return null;
        }
        return this.elementos[0];
    }
    
    estaVacia() {
        return this.elementos.length === 0;
    }
}
\`\`\`

## Algoritmos de Ordenamiento

### Bubble Sort - O(n²)
\`\`\`javascript
function bubbleSort(array) {
    let n = array.length;
    
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (array[j] > array[j + 1]) {
                // Intercambiar
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
            }
        }
    }
    
    return array;
}
\`\`\`

### Quick Sort - O(n log n) promedio
\`\`\`javascript
function quickSort(array) {
    if (array.length <= 1) {
        return array;
    }
    
    let pivote = array[Math.floor(array.length / 2)];
    let menores = [];
    let iguales = [];
    let mayores = [];
    
    for (let elemento of array) {
        if (elemento < pivote) {
            menores.push(elemento);
        } else if (elemento === pivote) {
            iguales.push(elemento);
        } else {
            mayores.push(elemento);
        }
    }
    
    return [...quickSort(menores), ...iguales, ...quickSort(mayores)];
}
\`\`\`

## Algoritmos de Búsqueda

### Búsqueda Lineal - O(n)
\`\`\`javascript
function busquedaLineal(array, objetivo) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === objetivo) {
            return i;
        }
    }
    return -1;
}
\`\`\`

### Búsqueda Binaria - O(log n)
\`\`\`javascript
function busquedaBinaria(array, objetivo) {
    let izquierda = 0;
    let derecha = array.length - 1;
    
    while (izquierda <= derecha) {
        let medio = Math.floor((izquierda + derecha) / 2);
        
        if (array[medio] === objetivo) {
            return medio;
        } else if (array[medio] < objetivo) {
            izquierda = medio + 1;
        } else {
            derecha = medio - 1;
        }
    }
    
    return -1;
}
\`\`\`

## Ejercicios Prácticos

### 1. Implementar una Pila con Mínimo
Crea una pila que además de push, pop y peek, tenga una función getMin() que retorne el elemento mínimo en O(1).

### 2. Detectar Ciclo en Lista Enlazada
Implementa el algoritmo "Floyd's Cycle Detection" (tortuga y liebre).

### 3. Merge Sort
Implementa el algoritmo merge sort que tiene complejidad O(n log n) garantizada.

### 4. Hash Table
Implementa una tabla hash básica con manejo de colisiones.

## Recursos para Profundizar

- **Libros:** "Introduction to Algorithms" (CLRS)
- **Plataformas:** LeetCode, HackerRank, CodeSignal
- **Visualizaciones:** VisuAlgo.net
- **Documentación:** GeeksforGeeks

¡Dominar algoritmos y estructuras de datos te convertirá en un programador más eficiente y te abrirá puertas en tu carrera!`
      },
      {
        id: "oop-principles",
        title: "Programación Orientada a Objetos",
        description: "Principios fundamentales de OOP",
        duration: "2 semanas",
        type: "theory",
        content: `# Programación Orientada a Objetos (OOP)

## ¿Qué es la Programación Orientada a Objetos?

La POO es un paradigma de programación que organiza el código en **objetos** que contienen datos (atributos) y funciones (métodos). Es como modelar el mundo real en código.

## Los 4 Pilares de la POO

### 1. Encapsulación
Ocultar los detalles internos y exponer solo lo necesario.

\`\`\`javascript
class CuentaBancaria {
    #saldo; // Propiedad privada
    
    constructor(saldoInicial) {
        this.#saldo = saldoInicial;
    }
    
    // Método público para acceder al saldo
    obtenerSaldo() {
        return this.#saldo;
    }
    
    // Método público para depositar
    depositar(cantidad) {
        if (cantidad > 0) {
            this.#saldo += cantidad;
            return true;
        }
        return false;
    }
    
    // Método público para retirar
    retirar(cantidad) {
        if (cantidad > 0 && cantidad <= this.#saldo) {
            this.#saldo -= cantidad;
            return true;
        }
        return false;
    }
}

let cuenta = new CuentaBancaria(1000);
console.log(cuenta.obtenerSaldo()); // 1000
cuenta.depositar(500);
console.log(cuenta.obtenerSaldo()); // 1500
// cuenta.#saldo = 0; // Error: no se puede acceder directamente
\`\`\`

### 2. Herencia
Crear nuevas clases basadas en clases existentes.

\`\`\`javascript
// Clase padre
class Vehiculo {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
        this.velocidad = 0;
    }
    
    acelerar(incremento) {
        this.velocidad += incremento;
        console.log(\`Acelerando... Velocidad: \${this.velocidad} km/h\`);
    }
    
    frenar() {
        this.velocidad = 0;
        console.log("Vehículo detenido");
    }
    
    obtenerInfo() {
        return \`\${this.marca} \${this.modelo} (\${this.año})\`;
    }
}

// Clase hija
class Auto extends Vehiculo {
    constructor(marca, modelo, año, numeroPuertas) {
        super(marca, modelo, año); // Llamar al constructor padre
        this.numeroPuertas = numeroPuertas;
    }
    
    // Método específico de Auto
    abrirPuertas() {
        console.log(\`Abriendo las \${this.numeroPuertas} puertas\`);
    }
    
    // Sobrescribir método del padre
    obtenerInfo() {
        return \`\${super.obtenerInfo()} - \${this.numeroPuertas} puertas\`;
    }
}

// Otra clase hija
class Motocicleta extends Vehiculo {
    constructor(marca, modelo, año, cilindrada) {
        super(marca, modelo, año);
        this.cilindrada = cilindrada;
    }
    
    hacerCaballito() {
        console.log("¡Haciendo caballito!");
    }
    
    obtenerInfo() {
        return \`\${super.obtenerInfo()} - \${this.cilindrada}cc\`;
    }
}

let auto = new Auto("Toyota", "Corolla", 2023, 4);
let moto = new Motocicleta("Honda", "CBR", 2023, 600);

console.log(auto.obtenerInfo());
auto.acelerar(50);
auto.abrirPuertas();

console.log(moto.obtenerInfo());
moto.acelerar(80);
moto.hacerCaballito();
\`\`\`

### 3. Polimorfismo
La capacidad de que diferentes objetos respondan al mismo método de manera diferente.

\`\`\`javascript
class Forma {
    calcularArea() {
        throw new Error("Método debe ser implementado por la subclase");
    }
    
    calcularPerimetro() {
        throw new Error("Método debe ser implementado por la subclase");
    }
}

class Rectangulo extends Forma {
    constructor(ancho, alto) {
        super();
        this.ancho = ancho;
        this.alto = alto;
    }
    
    calcularArea() {
        return this.ancho * this.alto;
    }
    
    calcularPerimetro() {
        return 2 * (this.ancho + this.alto);
    }
}

class Circulo extends Forma {
    constructor(radio) {
        super();
        this.radio = radio;
    }
    
    calcularArea() {
        return Math.PI * this.radio * this.radio;
    }
    
    calcularPerimetro() {
        return 2 * Math.PI * this.radio;
    }
}

class Triangulo extends Forma {
    constructor(base, altura, lado1, lado2, lado3) {
        super();
        this.base = base;
        this.altura = altura;
        this.lado1 = lado1;
        this.lado2 = lado2;
        this.lado3 = lado3;
    }
    
    calcularArea() {
        return (this.base * this.altura) / 2;
    }
    
    calcularPerimetro() {
        return this.lado1 + this.lado2 + this.lado3;
    }
}

// Polimorfismo en acción
function procesarFormas(formas) {
    formas.forEach(forma => {
        console.log(\`Área: \${forma.calcularArea().toFixed(2)}\`);
        console.log(\`Perímetro: \${forma.calcularPerimetro().toFixed(2)}\`);
        console.log("---");
    });
}

let formas = [
    new Rectangulo(5, 3),
    new Circulo(4),
    new Triangulo(6, 4, 5, 5, 6)
];

procesarFormas(formas);
\`\`\`

### 4. Abstracción
Simplificar la complejidad ocultando detalles innecesarios.

\`\`\`javascript
// Clase abstracta para manejar diferentes tipos de empleados
class Empleado {
    constructor(nombre, salarioBase) {
        if (this.constructor === Empleado) {
            throw new Error("No se puede instanciar una clase abstracta");
        }
        this.nombre = nombre;
        this.salarioBase = salarioBase;
    }
    
    // Método abstracto - debe ser implementado por subclases
    calcularSalario() {
        throw new Error("Método abstracto debe ser implementado");
    }
    
    // Método concreto
    obtenerInfo() {
        return \`Empleado: \${this.nombre}, Salario: $\${this.calcularSalario()}\`;
    }
}

class EmpleadoTiempoCompleto extends Empleado {
    constructor(nombre, salarioBase, bonificacion) {
        super(nombre, salarioBase);
        this.bonificacion = bonificacion;
    }
    
    calcularSalario() {
        return this.salarioBase + this.bonificacion;
    }
}

class EmpleadoPorHoras extends Empleado {
    constructor(nombre, tarifaPorHora, horasTrabajadas) {
        super(nombre, 0);
        this.tarifaPorHora = tarifaPorHora;
        this.horasTrabajadas = horasTrabajadas;
    }
    
    calcularSalario() {
        return this.tarifaPorHora * this.horasTrabajadas;
    }
}

class Freelancer extends Empleado {
    constructor(nombre, proyectosCompletados, tarifaPorProyecto) {
        super(nombre, 0);
        this.proyectosCompletados = proyectosCompletados;
        this.tarifaPorProyecto = tarifaPorProyecto;
    }
    
    calcularSalario() {
        return this.proyectosCompletados * this.tarifaPorProyecto;
    }
}

// Sistema de nómina que funciona con cualquier tipo de empleado
class SistemaNomina {
    constructor() {
        this.empleados = [];
    }
    
    agregarEmpleado(empleado) {
        this.empleados.push(empleado);
    }
    
    calcularNominaTotal() {
        return this.empleados.reduce((total, empleado) => {
            return total + empleado.calcularSalario();
        }, 0);
    }
    
    generarReporte() {
        console.log("=== REPORTE DE NÓMINA ===");
        this.empleados.forEach(empleado => {
            console.log(empleado.obtenerInfo());
        });
        console.log(\`Total a pagar: $\${this.calcularNominaTotal()}\`);
    }
}

// Uso del sistema
let nomina = new SistemaNomina();

nomina.agregarEmpleado(new EmpleadoTiempoCompleto("Ana García", 3000, 500));
nomina.agregarEmpleado(new EmpleadoPorHoras("Carlos López", 25, 40));
nomina.agregarEmpleado(new Freelancer("María Rodríguez", 3, 800));

nomina.generarReporte();
\`\`\`

## Principios SOLID

### S - Single Responsibility Principle
Cada clase debe tener una sola razón para cambiar.

\`\`\`javascript
// ❌ Mal: Una clase con múltiples responsabilidades
class Usuario {
    constructor(nombre, email) {
        this.nombre = nombre;
        this.email = email;
    }
    
    // Responsabilidad 1: Validación
    validarEmail() {
        return this.email.includes('@');
    }
    
    // Responsabilidad 2: Persistencia
    guardarEnBaseDatos() {
        // Código para guardar en BD
    }
    
    // Responsabilidad 3: Notificaciones
    enviarEmailBienvenida() {
        // Código para enviar email
    }
}

// ✅ Bien: Separar responsabilidades
class Usuario {
    constructor(nombre, email) {
        this.nombre = nombre;
        this.email = email;
    }
}

class ValidadorUsuario {
    static validarEmail(email) {
        return email.includes('@');
    }
}

class RepositorioUsuario {
    static guardar(usuario) {
        // Código para guardar en BD
    }
}

class ServicioNotificacion {
    static enviarBienvenida(usuario) {
        // Código para enviar email
    }
}
\`\`\`

## Patrones de Diseño Básicos

### Singleton
\`\`\`javascript
class ConfiguracionApp {
    constructor() {
        if (ConfiguracionApp.instancia) {
            return ConfiguracionApp.instancia;
        }
        
        this.configuraciones = {
            tema: 'claro',
            idioma: 'es',
            version: '1.0.0'
        };
        
        ConfiguracionApp.instancia = this;
    }
    
    obtenerConfiguracion(clave) {
        return this.configuraciones[clave];
    }
    
    establecerConfiguracion(clave, valor) {
        this.configuraciones[clave] = valor;
    }
}

// Siempre retorna la misma instancia
let config1 = new ConfiguracionApp();
let config2 = new ConfiguracionApp();

console.log(config1 === config2); // true
\`\`\`

### Factory
\`\`\`javascript
class FabricaVehiculos {
    static crearVehiculo(tipo, marca, modelo) {
        switch (tipo.toLowerCase()) {
            case 'auto':
                return new Auto(marca, modelo);
            case 'motocicleta':
                return new Motocicleta(marca, modelo);
            case 'camion':
                return new Camion(marca, modelo);
            default:
                throw new Error('Tipo de vehículo no soportado');
        }
    }
}

// Uso
let vehiculo1 = FabricaVehiculos.crearVehiculo('auto', 'Toyota', 'Corolla');
let vehiculo2 = FabricaVehiculos.crearVehiculo('motocicleta', 'Honda', 'CBR');
\`\`\`

## Ejercicios Prácticos

### 1. Sistema de Biblioteca
Crea un sistema que maneje:
- Libros, Revistas, DVDs (herencia)
- Usuarios (estudiantes, profesores) con diferentes privilegios
- Sistema de préstamos

### 2. Juego de RPG
Implementa:
- Personajes (guerrero, mago, arquero) con habilidades únicas
- Sistema de inventario
- Sistema de combate polimórfico

### 3. E-commerce
Diseña:
- Productos con diferentes tipos (físicos, digitales)
- Carrito de compras
- Diferentes métodos de pago
- Sistema de descuentos

## Beneficios de la POO

1. **Reutilización:** Código que se puede usar en múltiples lugares
2. **Mantenibilidad:** Cambios localizados y controlados
3. **Escalabilidad:** Fácil agregar nuevas funcionalidades
4. **Organización:** Código más estructurado y comprensible
5. **Colaboración:** Equipos pueden trabajar en diferentes clases

¡La POO te ayudará a escribir código más limpio, organizado y mantenible!`
      }
    ]
  },
  {
    id: "fundamentals-advanced",
    title: "Fundamentos de Programación - Avanzado",
    description: "Conceptos avanzados: patrones, arquitectura y optimización",
    level: "advanced",
    duration: "8 semanas",
    modules: [
      {
        id: "design-patterns",
        title: "Patrones de Diseño",
        description: "Soluciones probadas a problemas comunes",
        duration: "3 semanas",
        type: "theory",
        content: `# Patrones de Diseño

## ¿Qué son los Patrones de Diseño?

Los patrones de diseño son soluciones reutilizables a problemas comunes en el desarrollo de software. Son como "recetas" probadas que puedes aplicar en diferentes situaciones.

## Categorías de Patrones

### 1. Patrones Creacionales
Se enfocan en la creación de objetos.

#### Singleton
Garantiza que una clase tenga solo una instancia.

\`\`\`javascript
class Logger {
    constructor() {
        if (Logger.instance) {
            return Logger.instance;
        }
        
        this.logs = [];
        Logger.instance = this;
    }
    
    log(mensaje) {
        const timestamp = new Date().toISOString();
        this.logs.push(\`[\${timestamp}] \${mensaje}\`);
        console.log(\`[\${timestamp}] \${mensaje}\`);
    }
    
    obtenerLogs() {
        return this.logs;
    }
    
    limpiarLogs() {
        this.logs = [];
    }
}

// Uso
const logger1 = new Logger();
const logger2 = new Logger();

logger1.log("Primera entrada");
logger2.log("Segunda entrada");

console.log(logger1 === logger2); // true
console.log(logger1.obtenerLogs()); // Ambas entradas
\`\`\`

#### Factory Method
Crea objetos sin especificar la clase exacta.

\`\`\`javascript
// Productos
class NotificacionEmail {
    enviar(mensaje) {
        console.log(\`📧 Email: \${mensaje}\`);
    }
}

class NotificacionSMS {
    enviar(mensaje) {
        console.log(\`📱 SMS: \${mensaje}\`);
    }
}

class NotificacionPush {
    enviar(mensaje) {
        console.log(\`🔔 Push: \${mensaje}\`);
    }
}

// Factory
class FabricaNotificaciones {
    static crearNotificacion(tipo) {
        switch (tipo.toLowerCase()) {
            case 'email':
                return new NotificacionEmail();
            case 'sms':
                return new NotificacionSMS();
            case 'push':
                return new NotificacionPush();
            default:
                throw new Error(\`Tipo de notificación no soportado: \${tipo}\`);
        }
    }
}

// Uso
function enviarNotificacion(tipo, mensaje) {
    const notificacion = FabricaNotificaciones.crearNotificacion(tipo);
    notificacion.enviar(mensaje);
}

enviarNotificacion('email', 'Bienvenido al sistema');
enviarNotificacion('sms', 'Código de verificación: 123456');
enviarNotificacion('push', 'Nueva actualización disponible');
\`\`\`

#### Builder
Construye objetos complejos paso a paso.

\`\`\`javascript
class Pizza {
    constructor() {
        this.tamaño = '';
        this.masa = '';
        this.ingredientes = [];
        this.precio = 0;
    }
    
    mostrarPizza() {
        console.log(\`Pizza \${this.tamaño} con masa \${this.masa}\`);
        console.log(\`Ingredientes: \${this.ingredientes.join(', ')}\`);
        console.log(\`Precio: $\${this.precio}\`);
    }
}

class ConstructorPizza {
    constructor() {
        this.pizza = new Pizza();
    }
    
    establecerTamaño(tamaño) {
        this.pizza.tamaño = tamaño;
        this.pizza.precio += this.obtenerPrecioTamaño(tamaño);
        return this;
    }
    
    establecerMasa(masa) {
        this.pizza.masa = masa;
        this.pizza.precio += this.obtenerPrecioMasa(masa);
        return this;
    }
    
    agregarIngrediente(ingrediente) {
        this.pizza.ingredientes.push(ingrediente);
        this.pizza.precio += 2;
        return this;
    }
    
    obtenerPrecioTamaño(tamaño) {
        const precios = { 'pequeña': 10, 'mediana': 15, 'grande': 20 };
        return precios[tamaño] || 0;
    }
    
    obtenerPrecioMasa(masa) {
        const precios = { 'delgada': 0, 'gruesa': 3, 'rellena': 5 };
        return precios[masa] || 0;
    }
    
    construir() {
        return this.pizza;
    }
}

// Uso
const pizza = new ConstructorPizza()
    .establecerTamaño('grande')
    .establecerMasa('gruesa')
    .agregarIngrediente('pepperoni')
    .agregarIngrediente('champiñones')
    .agregarIngrediente('queso extra')
    .construir();

pizza.mostrarPizza();
\`\`\`

### 2. Patrones Estructurales
Se enfocan en la composición de clases y objetos.

#### Adapter
Permite que interfaces incompatibles trabajen juntas.

\`\`\`javascript
// Sistema antiguo
class ReproductorMP3 {
    reproducirMP3(archivo) {
        console.log(\`🎵 Reproduciendo MP3: \${archivo}\`);
    }
}

// Nuevos formatos
class ReproductorMP4 {
    reproducirMP4(archivo) {
        console.log(\`🎬 Reproduciendo MP4: \${archivo}\`);
    }
}

class ReproductorVLC {
    reproducirVLC(archivo) {
        console.log(\`📹 Reproduciendo VLC: \${archivo}\`);
    }
}

// Adapter
class AdaptadorAudio {
    constructor(tipo) {
        if (tipo === 'mp4') {
            this.reproductor = new ReproductorMP4();
        } else if (tipo === 'vlc') {
            this.reproductor = new ReproductorVLC();
        }
    }
    
    reproducir(tipo, archivo) {
        if (tipo === 'mp4') {
            this.reproductor.reproducirMP4(archivo);
        } else if (tipo === 'vlc') {
            this.reproductor.reproducirVLC(archivo);
        }
    }
}

// Cliente que usa la interfaz unificada
class ReproductorAudio {
    reproducir(tipo, archivo) {
        if (tipo === 'mp3') {
            const reproductor = new ReproductorMP3();
            reproductor.reproducirMP3(archivo);
        } else {
            const adaptador = new AdaptadorAudio(tipo);
            adaptador.reproducir(tipo, archivo);
        }
    }
}

// Uso
const reproductor = new ReproductorAudio();
reproductor.reproducir('mp3', 'cancion.mp3');
reproductor.reproducir('mp4', 'video.mp4');
reproductor.reproducir('vlc', 'pelicula.vlc');
\`\`\`

#### Decorator
Añade funcionalidad a objetos dinámicamente.

\`\`\`javascript
// Componente base
class Cafe {
    obtenerDescripcion() {
        return "Café simple";
    }
    
    obtenerPrecio() {
        return 2.00;
    }
}

// Decorador base
class DecoradorCafe {
    constructor(cafe) {
        this.cafe = cafe;
    }
    
    obtenerDescripcion() {
        return this.cafe.obtenerDescripcion();
    }
    
    obtenerPrecio() {
        return this.cafe.obtenerPrecio();
    }
}

// Decoradores concretos
class Leche extends DecoradorCafe {
    obtenerDescripcion() {
        return this.cafe.obtenerDescripcion() + ", Leche";
    }
    
    obtenerPrecio() {
        return this.cafe.obtenerPrecio() + 0.50;
    }
}

class Azucar extends DecoradorCafe {
    obtenerDescripcion() {
        return this.cafe.obtenerDescripcion() + ", Azúcar";
    }
    
    obtenerPrecio() {
        return this.cafe.obtenerPrecio() + 0.25;
    }
}

class Canela extends DecoradorCafe {
    obtenerDescripcion() {
        return this.cafe.obtenerDescripcion() + ", Canela";
    }
    
    obtenerPrecio() {
        return this.cafe.obtenerPrecio() + 0.75;
    }
}

// Uso
let miCafe = new Cafe();
console.log(\`\${miCafe.obtenerDescripcion()} - $\${miCafe.obtenerPrecio()}\`);

miCafe = new Leche(miCafe);
console.log(\`\${miCafe.obtenerDescripcion()} - $\${miCafe.obtenerPrecio()}\`);

miCafe = new Azucar(miCafe);
console.log(\`\${miCafe.obtenerDescripcion()} - $\${miCafe.obtenerPrecio()}\`);

miCafe = new Canela(miCafe);
console.log(\`\${miCafe.obtenerDescripcion()} - $\${miCafe.obtenerPrecio()}\`);
\`\`\`

### 3. Patrones Comportamentales
Se enfocan en la comunicación entre objetos.

#### Observer
Notifica a múltiples objetos sobre cambios de estado.

\`\`\`javascript
class Observable {
    constructor() {
        this.observadores = [];
    }
    
    suscribir(observador) {
        this.observadores.push(observador);
    }
    
    desuscribir(observador) {
        this.observadores = this.observadores.filter(obs => obs !== observador);
    }
    
    notificar(datos) {
        this.observadores.forEach(observador => {
            observador.actualizar(datos);
        });
    }
}

class TiendaOnline extends Observable {
    constructor() {
        super();
        this.productos = [];
    }
    
    agregarProducto(producto) {
        this.productos.push(producto);
        this.notificar({
            tipo: 'PRODUCTO_AGREGADO',
            producto: producto,
            timestamp: new Date()
        });
    }
    
    cambiarPrecio(idProducto, nuevoPrecio) {
        const producto = this.productos.find(p => p.id === idProducto);
        if (producto) {
            const precioAnterior = producto.precio;
            producto.precio = nuevoPrecio;
            this.notificar({
                tipo: 'PRECIO_CAMBIADO',
                producto: producto,
                precioAnterior: precioAnterior,
                timestamp: new Date()
            });
        }
    }
}

// Observadores
class NotificadorEmail {
    actualizar(datos) {
        if (datos.tipo === 'PRODUCTO_AGREGADO') {
            console.log(\`📧 Email: Nuevo producto disponible - \${datos.producto.nombre}\`);
        } else if (datos.tipo === 'PRECIO_CAMBIADO') {
            console.log(\`📧 Email: Cambio de precio en \${datos.producto.nombre}: $\${datos.precioAnterior} → $\${datos.producto.precio}\`);
        }
    }
}

class AnalyticsTracker {
    actualizar(datos) {
        console.log(\`📊 Analytics: Evento registrado - \${datos.tipo} a las \${datos.timestamp.toLocaleTimeString()}\`);
    }
}

class InventarioManager {
    actualizar(datos) {
        if (datos.tipo === 'PRODUCTO_AGREGADO') {
            console.log(\`📦 Inventario: Producto \${datos.producto.nombre} agregado al catálogo\`);
        }
    }
}

// Uso
const tienda = new TiendaOnline();
const emailNotifier = new NotificadorEmail();
const analytics = new AnalyticsTracker();
const inventario = new InventarioManager();

tienda.suscribir(emailNotifier);
tienda.suscribir(analytics);
tienda.suscribir(inventario);

tienda.agregarProducto({ id: 1, nombre: 'Laptop', precio: 999 });
tienda.cambiarPrecio(1, 899);
\`\`\`

#### Strategy
Permite cambiar algoritmos dinámicamente.

\`\`\`javascript
// Estrategias de descuento
class EstrategiaDescuentoRegular {
    calcular(precio) {
        return precio; // Sin descuento
    }
    
    obtenerDescripcion() {
        return "Sin descuento";
    }
}

class EstrategiaDescuentoEstudiante {
    calcular(precio) {
        return precio * 0.9; // 10% descuento
    }
    
    obtenerDescripcion() {
        return "Descuento estudiante (10%)";
    }
}

class EstrategiaDescuentoVIP {
    calcular(precio) {
        return precio * 0.8; // 20% descuento
    }
    
    obtenerDescripcion() {
        return "Descuento VIP (20%)";
    }
}

class EstrategiaDescuentoEmpleado {
    calcular(precio) {
        return precio * 0.7; // 30% descuento
    }
    
    obtenerDescripcion() {
        return "Descuento empleado (30%)";
    }
}

// Contexto
class CarritoCompras {
    constructor() {
        this.productos = [];
        this.estrategiaDescuento = new EstrategiaDescuentoRegular();
    }
    
    agregarProducto(producto) {
        this.productos.push(producto);
    }
    
    establecerEstrategiaDescuento(estrategia) {
        this.estrategiaDescuento = estrategia;
    }
    
    calcularSubtotal() {
        return this.productos.reduce((total, producto) => {
            return total + (producto.precio * producto.cantidad);
        }, 0);
    }
    
    calcularTotal() {
        const subtotal = this.calcularSubtotal();
        return this.estrategiaDescuento.calcular(subtotal);
    }
    
    mostrarResumen() {
        console.log("=== RESUMEN DE COMPRA ===");
        this.productos.forEach(producto => {
            console.log(\`\${producto.nombre} x\${producto.cantidad} - $\${producto.precio * producto.cantidad}\`);
        });
        console.log(\`Subtotal: $\${this.calcularSubtotal().toFixed(2)}\`);
        console.log(\`Descuento aplicado: \${this.estrategiaDescuento.obtenerDescripcion()}\`);
        console.log(\`Total: $\${this.calcularTotal().toFixed(2)}\`);
    }
}

// Uso
const carrito = new CarritoCompras();

carrito.agregarProducto({ nombre: 'Laptop', precio: 1000, cantidad: 1 });
carrito.agregarProducto({ nombre: 'Mouse', precio: 50, cantidad: 2 });

// Cliente regular
carrito.mostrarResumen();

// Cliente estudiante
carrito.establecerEstrategiaDescuento(new EstrategiaDescuentoEstudiante());
carrito.mostrarResumen();

// Cliente VIP
carrito.establecerEstrategiaDescuento(new EstrategiaDescuentoVIP());
carrito.mostrarResumen();
\`\`\`

#### Command
Encapsula una solicitud como un objeto.

\`\`\`javascript
// Receptor
class Editor {
    constructor() {
        this.contenido = "";
        this.historial = [];
    }
    
    escribir(texto) {
        this.contenido += texto;
    }
    
    borrar(cantidad) {
        this.contenido = this.contenido.slice(0, -cantidad);
    }
    
    obtenerContenido() {
        return this.contenido;
    }
    
    establecerContenido(contenido) {
        this.contenido = contenido;
    }
}

// Comando base
class Comando {
    ejecutar() {
        throw new Error("Método ejecutar debe ser implementado");
    }
    
    deshacer() {
        throw new Error("Método deshacer debe ser implementado");
    }
}

// Comandos concretos
class ComandoEscribir extends Comando {
    constructor(editor, texto) {
        super();
        this.editor = editor;
        this.texto = texto;
    }
    
    ejecutar() {
        this.editor.escribir(this.texto);
    }
    
    deshacer() {
        this.editor.borrar(this.texto.length);
    }
}

class ComandoBorrar extends Comando {
    constructor(editor, cantidad) {
        super();
        this.editor = editor;
        this.cantidad = cantidad;
        this.textoEliminado = "";
    }
    
    ejecutar() {
        const contenido = this.editor.obtenerContenido();
        this.textoEliminado = contenido.slice(-this.cantidad);
        this.editor.borrar(this.cantidad);
    }
    
    deshacer() {
        this.editor.escribir(this.textoEliminado);
    }
}

// Invocador
class InvocadorEditor {
    constructor() {
        this.historial = [];
        this.posicionActual = -1;
    }
    
    ejecutarComando(comando) {
        // Eliminar comandos después de la posición actual
        this.historial = this.historial.slice(0, this.posicionActual + 1);
        
        comando.ejecutar();
        this.historial.push(comando);
        this.posicionActual++;
    }
    
    deshacer() {
        if (this.posicionActual >= 0) {
            const comando = this.historial[this.posicionActual];
            comando.deshacer();
            this.posicionActual--;
        }
    }
    
    rehacer() {
        if (this.posicionActual < this.historial.length - 1) {
            this.posicionActual++;
            const comando = this.historial[this.posicionActual];
            comando.ejecutar();
        }
    }
}

// Uso
const editor = new Editor();
const invocador = new InvocadorEditor();

// Escribir texto
invocador.ejecutarComando(new ComandoEscribir(editor, "Hola "));
console.log(editor.obtenerContenido()); // "Hola "

invocador.ejecutarComando(new ComandoEscribir(editor, "mundo!"));
console.log(editor.obtenerContenido()); // "Hola mundo!"

// Borrar texto
invocador.ejecutarComando(new ComandoBorrar(editor, 6));
console.log(editor.obtenerContenido()); // "Hola "

// Deshacer
invocador.deshacer();
console.log(editor.obtenerContenido()); // "Hola mundo!"

// Rehacer
invocador.rehacer();
console.log(editor.obtenerContenido()); // "Hola "
\`\`\`

## Cuándo Usar Cada Patrón

### Patrones Creacionales
- **Singleton:** Configuraciones, loggers, conexiones de BD
- **Factory:** Crear objetos basados en parámetros
- **Builder:** Objetos complejos con muchas opciones

### Patrones Estructurales
- **Adapter:** Integrar sistemas legacy
- **Decorator:** Añadir funcionalidades dinámicamente
- **Facade:** Simplificar interfaces complejas

### Patrones Comportamentales
- **Observer:** Sistemas de notificaciones
- **Strategy:** Algoritmos intercambiables
- **Command:** Sistemas de undo/redo, macros

## Ejercicios Prácticos

### 1. Sistema de Pagos
Implementa diferentes métodos de pago usando Strategy pattern.

### 2. Editor de Texto
Crea un editor con undo/redo usando Command pattern.

### 3. Sistema de Notificaciones
Usa Observer para notificar múltiples canales.

### 4. Configuración de Aplicación
Implementa Singleton para manejar configuraciones globales.

¡Los patrones de diseño te ayudarán a escribir código más mantenible y escalable!`
      }
    ]
  },
  {
    id: "javascript-essential",
    title: "JavaScript - Esencial",
    description: "Domina el lenguaje de la web desde cero",
    level: "beginner",
    duration: "6 semanas",
    modules: [
      {
        id: "js-intro",
        title: "Introducción a JavaScript",
        description: "Sintaxis básica y primeros pasos",
        duration: "1 semana",
        type: "theory",
        content: `# JavaScript: El Lenguaje de la Web

## ¿Por qué JavaScript?

JavaScript es el único lenguaje que funciona nativamente en navegadores web, lo que lo convierte en **esencial** para el desarrollo web. Además, ahora también se usa para:

- **Backend:** Node.js
- **Aplicaciones móviles:** React Native
- **Aplicaciones de escritorio:** Electron
- **Inteligencia Artificial:** TensorFlow.js

## Tu Primer Programa

\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <title>Mi Primera Página</title>
</head>
<body>
    <h1>Hola Mundo</h1>
    <script>
        console.log("¡Mi primer programa en JavaScript!");
        alert("¡Bienvenido a la programación!");
    </script>
</body>
</html>
\`\`\`

## Sintaxis Básica

### Comentarios
\`\`\`javascript
// Esto es un comentario de línea

/* 
   Esto es un comentario
   de múltiples líneas
*/
\`\`\`

### Declaración de Variables
\`\`\`javascript
// Variables que pueden cambiar
let nombre = "Carlos";
let edad = 25;

// Constantes (no cambian)
const PI = 3.14159;
const EMPRESA = "CodeCraft";

// Evita usar var (forma antigua)
\`\`\`

### Funciones Básicas
\`\`\`javascript
// Función simple
function saludar() {
    console.log("¡Hola!");
}

// Función con parámetros
function saludarPersona(nombre) {
    console.log("¡Hola " + nombre + "!");
}

// Función que retorna un valor
function sumar(a, b) {
    return a + b;
}

// Llamar a las funciones
saludar();                    // ¡Hola!
saludarPersona("Ana");        // ¡Hola Ana!
let resultado = sumar(5, 3);  // 8
\`\`\`

## Estructuras de Control

### Condicionales
\`\`\`javascript
let edad = 20;

if (edad >= 18) {
    console.log("Eres mayor de edad");
} else {
    console.log("Eres menor de edad");
}

// Múltiples condiciones
let nota = 85;

if (nota >= 90) {
    console.log("Excelente");
} else if (nota >= 80) {
    console.log("Muy bien");
} else if (nota >= 70) {
    console.log("Bien");
} else {
    console.log("Necesitas mejorar");
}
\`\`\`

### Bucles
\`\`\`javascript
// Bucle for - cuando sabes cuántas veces repetir
for (let i = 1; i <= 5; i++) {
    console.log("Número: " + i);
}

// Bucle while - mientras se cumpla una condición
let contador = 0;
while (contador < 3) {
    console.log("Contador: " + contador);
    contador++;
}

// Bucle para arrays
let frutas = ["manzana", "banana", "naranja"];
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}
\`\`\`

## Arrays y Objetos

### Arrays (Listas)
\`\`\`javascript
let numeros = [1, 2, 3, 4, 5];
let nombres = ["Ana", "Carlos", "María"];

// Acceder a elementos
console.log(nombres[0]);  // "Ana"
console.log(nombres[2]);  // "María"

// Modificar elementos
nombres[1] = "Pedro";
console.log(nombres);     // ["Ana", "Pedro", "María"]

// Métodos útiles
nombres.push("Luis");     // Agregar al final
nombres.pop();            // Quitar el último
console.log(nombres.length); // Cantidad de elementos
\`\`\`

### Objetos
\`\`\`javascript
let persona = {
    nombre: "Ana",
    edad: 28,
    ciudad: "Madrid",
    esProgramadora: true,
    
    // Método dentro del objeto
    presentarse: function() {
        return "Hola, soy " + this.nombre;
    }
};

// Acceder a propiedades
console.log(persona.nombre);        // "Ana"
console.log(persona["edad"]);       // 28
console.log(persona.presentarse()); // "Hola, soy Ana"

// Modificar propiedades
persona.edad = 29;
persona.trabajo = "Desarrolladora";
\`\`\`

## Proyecto Práctico: Lista de Tareas

\`\`\`javascript
// Array para almacenar las tareas
let tareas = [];

// Función para agregar tarea
function agregarTarea(descripcion) {
    let nuevaTarea = {
        id: tareas.length + 1,
        descripcion: descripcion,
        completada: false,
        fechaCreacion: new Date()
    };
    
    tareas.push(nuevaTarea);
    console.log("Tarea agregada: " + descripcion);
}

// Función para completar tarea
function completarTarea(id) {
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id === id) {
            tareas[i].completada = true;
            console.log("Tarea completada: " + tareas[i].descripcion);
            return;
        }
    }
    console.log("Tarea no encontrada");
}

// Función para mostrar todas las tareas
function mostrarTareas() {
    console.log("=== MIS TAREAS ===");
    for (let i = 0; i < tareas.length; i++) {
        let estado = tareas[i].completada ? "✅" : "⏳";
        console.log(estado + " " + tareas[i].descripcion);
    }
}

// Usar el sistema
agregarTarea("Aprender JavaScript");
agregarTarea("Hacer ejercicio");
agregarTarea("Leer un libro");

mostrarTareas();
completarTarea(1);
mostrarTareas();
\`\`\`

## Ejercicios para Practicar

### 1. Calculadora Simple
Crea funciones para sumar, restar, multiplicar y dividir dos números.

### 2. Conversor de Temperatura
Crea funciones para convertir entre Celsius y Fahrenheit.

### 3. Validador de Contraseña
Crea una función que valide si una contraseña:
- Tiene al menos 8 caracteres
- Contiene al menos un número
- Contiene al menos una letra mayúscula

### 4. Juego de Adivinanza
Crea un juego donde la computadora piensa un número del 1 al 100 y el usuario debe adivinarlo.

## Recursos Adicionales

- **MDN Web Docs:** [developer.mozilla.org](https://developer.mozilla.org)
- **JavaScript.info:** Tutorial completo y gratuito
- **Console del navegador:** F12 para practicar código

¡Recuerda: La práctica hace al programador! Experimenta con cada concepto y crea tus propios ejemplos.`
      }
    ]
  },
  {
    id: "react-frontend",
    title: "React - Interfaces Modernas",
    description: "Crea aplicaciones web interactivas con React",
    level: "intermediate",
    duration: "8 semanas",
    modules: [
      {
        id: "react-intro",
        title: "Introducción a React",
        description: "Componentes, JSX y el Virtual DOM",
        duration: "1 semana",
        type: "theory",
        content: `# React: La Biblioteca de Facebook

## ¿Qué es React?

React es una biblioteca de JavaScript creada por Facebook para construir interfaces de usuario interactivas. Su filosofía principal es dividir la interfaz en **componentes reutilizables**.

### ¿Por qué React?

1. **Reutilización de código:** Escribe una vez, usa en cualquier lugar
2. **Virtual DOM:** Actualizaciones súper rápidas
3. **Comunidad enorme:** Miles de librerías y recursos
4. **Demanda laboral:** Una de las tecnologías más pedidas

## Conceptos Fundamentales

### 1. Componentes
Un componente es como una función que retorna HTML:

\`\`\`jsx
function Saludo() {
    return <h1>¡Hola desde React!</h1>;
}
\`\`\`

### 2. JSX (JavaScript XML)
JSX nos permite escribir HTML dentro de JavaScript:

\`\`\`jsx
function App() {
    const nombre = "Ana";
    const edad = 25;
    
    return (
        <div>
            <h1>Perfil de Usuario</h1>
            <p>Nombre: {nombre}</p>
            <p>Edad: {edad} años</p>
            <p>Mayor de edad: {edad >= 18 ? "Sí" : "No"}</p>
        </div>
    );
}
\`\`\`

### 3. Props (Propiedades)
Los props son datos que pasamos a un componente:

\`\`\`jsx
function TarjetaUsuario(props) {
    return (
        <div className="tarjeta">
            <h2>{props.nombre}</h2>
            <p>Edad: {props.edad}</p>
            <p>Ciudad: {props.ciudad}</p>
        </div>
    );
}

function App() {
    return (
        <div>
            <TarjetaUsuario 
                nombre="Carlos" 
                edad={30} 
                ciudad="Madrid" 
            />
            <TarjetaUsuario 
                nombre="María" 
                edad={25} 
                ciudad="Barcelona" 
            />
        </div>
    );
}
\`\`\`

### 4. Estado (State)
El estado permite que los componentes "recuerden" información:

\`\`\`jsx
import { useState } from 'react';

function Contador() {
    const [numero, setNumero] = useState(0);
    
    const incrementar = () => {
        setNumero(numero + 1);
    };
    
    const decrementar = () => {
        setNumero(numero - 1);
    };
    
    return (
        <div>
            <h2>Contador: {numero}</h2>
            <button onClick={incrementar}>+</button>
            <button onClick={decrementar}>-</button>
        </div>
    );
}
\`\`\`

## Tu Primera Aplicación React

Vamos a crear una lista de tareas interactiva:

\`\`\`jsx
import { useState } from 'react';

function TodoApp() {
    const [tareas, setTareas] = useState([]);
    const [nuevaTarea, setNuevaTarea] = useState('');
    
    const agregarTarea = () => {
        if (nuevaTarea.trim() !== '') {
            const tarea = {
                id: Date.now(),
                texto: nuevaTarea,
                completada: false
            };
            setTareas([...tareas, tarea]);
            setNuevaTarea('');
        }
    };
    
    const toggleTarea = (id) => {
        setTareas(tareas.map(tarea => 
            tarea.id === id 
                ? { ...tarea, completada: !tarea.completada }
                : tarea
        ));
    };
    
    const eliminarTarea = (id) => {
        setTareas(tareas.filter(tarea => tarea.id !== id));
    };
    
    return (
        <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
            <h1>Mi Lista de Tareas</h1>
            
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    value={nuevaTarea}
                    onChange={(e) => setNuevaTarea(e.target.value)}
                    placeholder="Escribe una nueva tarea..."
                    style={{ 
                        padding: '10px', 
                        marginRight: '10px',
                        border: '1px solid #ddd',
                        borderRadius: '4px'
                    }}
                />
                <button 
                    onClick={agregarTarea}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Agregar
                </button>
            </div>
            
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {tareas.map(tarea => (
                    <li 
                        key={tarea.id} 
                        style={{ 
                            padding: '10px',
                            marginBottom: '5px',
                            backgroundColor: tarea.completada ? '#d4edda' : '#f8f9fa',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}
                    >
                        <span 
                            style={{ 
                                textDecoration: tarea.completada ? 'line-through' : 'none',
                                cursor: 'pointer'
                            }}
                            onClick={() => toggleTarea(tarea.id)}
                        >
                            {tarea.texto}
                        </span>
                        <button 
                            onClick={() => eliminarTarea(tarea.id)}
                            style={{
                                backgroundColor: '#dc3545',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                padding: '5px 10px',
                                cursor: 'pointer'
                            }}
                        >
                            Eliminar
                        </button>
                    </li>
                ))}
            </ul>
            
            <p>Total de tareas: {tareas.length}</p>
            <p>Completadas: {tareas.filter(t => t.completada).length}</p>
            <p>Pendientes: {tareas.filter(t => !t.completada).length}</p>
        </div>
    );
}

export default TodoApp;
\`\`\`

## Hooks Esenciales

### useState - Manejar Estado
\`\`\`jsx
const [valor, setValor] = useState(valorInicial);
\`\`\`

### useEffect - Efectos Secundarios
\`\`\`jsx
import { useEffect } from 'react';

function ComponenteConEfecto() {
    const [datos, setDatos] = useState([]);
    
    useEffect(() => {
        // Se ejecuta cuando el componente se monta
        console.log('Componente montado');
        
        // Cleanup (opcional)
        return () => {
            console.log('Componente desmontado');
        };
    }, []); // Array vacío = solo se ejecuta una vez
    
    return <div>Contenido del componente</div>;
}
\`\`\`

## Mejores Prácticas

1. **Un componente, una responsabilidad**
2. **Nombres descriptivos:** \`BotonEnviar\` mejor que \`Button1\`
3. **Extraer lógica compleja:** Usa custom hooks
4. **Props destructuring:**
   \`\`\`jsx
   function Saludo({ nombre, edad }) {
       return <p>Hola {nombre}, tienes {edad} años</p>;
   }
   \`\`\`

## Proyecto de Práctica: Aplicación del Clima

Crea una aplicación que:
1. Permita buscar el clima de una ciudad
2. Muestre temperatura, descripción y un icono
3. Guarde las búsquedas recientes
4. Tenga modo oscuro/claro

## Próximos Pasos

- **React Router:** Navegación entre páginas
- **Context API:** Compartir estado global
- **Bibliotecas de UI:** Material-UI, Chakra UI
- **Testing:** Jest y React Testing Library

¡React abre un mundo de posibilidades! Comienza con proyectos pequeños y ve aumentando la complejidad gradualmente.`
      }
    ]
  },
  {
    id: "html-esencial",
    title: "HTML Esencial",
    description: "Fundamentos del lenguaje de marcado para la web",
    level: "beginner",
    duration: "3-4 semanas",
    modules: [
      {
        id: "html-intro",
        title: "Introducción a HTML",
        description: "Conceptos básicos de HTML y estructura de documentos",
        duration: "1 semana",
        type: "theory",
        content: `# Introducción a HTML

HTML (HyperText Markup Language) es el lenguaje de marcado estándar para crear páginas web.

## ¿Qué es HTML?
- Lenguaje de marcado, no de programación
- Define la estructura y contenido de páginas web
- Utiliza etiquetas para marcar elementos
- Es la base de toda página web

## Estructura básica de un documento HTML:

\`\`\`html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi primera página</title>
</head>
<body>
    <h1>¡Hola Mundo!</h1>
    <p>Esta es mi primera página web.</p>
</body>
</html>
\`\`\`

## Elementos principales:
- **DOCTYPE**: Declara el tipo de documento
- **html**: Elemento raíz
- **head**: Metadatos del documento
- **body**: Contenido visible de la página

## Etiquetas de texto básicas:

\`\`\`html
<h1>Título principal</h1>
<h2>Subtítulo</h2>
<p>Párrafo de texto</p>
<strong>Texto en negrita</strong>
<em>Texto en cursiva</em>
<br> <!-- Salto de línea -->
<hr> <!-- Línea horizontal -->
\`\`\``,
        tasks: [
          {
            id: "html-basic-structure",
            title: "Crear estructura HTML básica",
            description: "Crea un documento HTML con la estructura básica",
            difficulty: "easy",
            estimatedTime: "30 minutos",
            code: `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi página web</title>
</head>
<body>
    <h1>Bienvenido a mi sitio web</h1>
    <p>Esta es mi primera página HTML.</p>
    <!-- Agrega más contenido aquí -->
</body>
</html>`
          }
        ]
      }
    ]
  },
  {
    id: "git-esencial",
    title: "Git Esencial",
    description: "Control de versiones con Git",
    level: "beginner",
    duration: "2-3 semanas",
    modules: [
      {
        id: "git-intro",
        title: "Introducción a Git",
        description: "Conceptos básicos de control de versiones",
        duration: "1 semana",
        type: "theory",
        content: `# Introducción a Git

Git es un sistema de control de versiones distribuido.

## ¿Por qué usar Git?
- Historial completo de cambios
- Colaboración en equipo
- Ramificación y fusión
- Respaldo distribuido

## Comandos básicos:

\`\`\`bash
# Inicializar repositorio
git init

# Clonar repositorio
git clone <url>

# Ver estado
git status

# Añadir archivos
git add .
git add archivo.txt

# Confirmar cambios
git commit -m "Mensaje descriptivo"

# Ver historial
git log
\`\`\`

## Flujo básico:
1. Modificar archivos
2. Añadir al área de preparación (staging)
3. Confirmar cambios (commit)
4. Enviar al repositorio remoto (push)`,
        tasks: [
          {
            id: "git-first-repo",
            title: "Crear primer repositorio",
            description: "Inicializa un repositorio y realiza tu primer commit",
            difficulty: "easy",
            estimatedTime: "45 minutos",
            code: `# Crear directorio del proyecto
mkdir mi-proyecto
cd mi-proyecto

# Inicializar Git
git init

# Crear archivo
echo "# Mi Proyecto" > README.md

# Añadir y confirmar
git add README.md
git commit -m "Primer commit: añadir README"

# Ver historial
git log --oneline`
          }
        ]
      }
    ]
  },
  {
    id: "java-esencial",
    title: "Java Esencial",
    description: "Fundamentos de programación en Java",
    level: "beginner",
    duration: "6-8 semanas",
    modules: [
      {
        id: "java-intro",
        title: "Introducción a Java",
        description: "Conceptos básicos de Java y programación orientada a objetos",
        duration: "2 semanas",
        type: "theory",
        content: `# Introducción a Java

Java es un lenguaje de programación orientado a objetos, robusto y multiplataforma.

## Características de Java:
- Orientado a objetos
- Multiplataforma ("Write once, run anywhere")
- Gestión automática de memoria
- Fuertemente tipado
- Seguro y robusto

## Primer programa en Java:

\`\`\`java
public class HolaMundo {
    public static void main(String[] args) {
        System.out.println("¡Hola, Mundo!");
    }
}
\`\`\`

## Tipos de datos primitivos:
- **byte**: -128 a 127
- **short**: -32,768 a 32,767
- **int**: -2^31 a 2^31-1
- **long**: -2^63 a 2^63-1
- **float**: números decimales (32 bits)
- **double**: números decimales (64 bits)
- **boolean**: true o false
- **char**: caracteres Unicode

## Variables y operadores:

\`\`\`java
public class Variables {
    public static void main(String[] args) {
        // Declaración de variables
        int edad = 25;
        double altura = 1.75;
        String nombre = "Juan";
        boolean esEstudiante = true;
        
        // Operaciones
        int suma = 10 + 5;
        double division = 10.0 / 3.0;
        String saludo = "Hola " + nombre;
        
        System.out.println(saludo);
    }
}
\`\`\``,
        tasks: [
          {
            id: "java-hello-world",
            title: "Programa Hola Mundo",
            description: "Crea tu primer programa en Java",
            difficulty: "easy",
            estimatedTime: "1 hora",
            code: `public class MiPrimerPrograma {
    public static void main(String[] args) {
        // Variables
        String nombre = "Estudiante";
        int edad = 25;
        double altura = 1.75;
        boolean esEstudiante = true;
        
        // Salida
        System.out.println("Hola, " + nombre);
        System.out.println("Edad: " + edad + " años");
        System.out.println("Altura: " + altura + " metros");
        System.out.println("¿Es estudiante? " + esEstudiante);
    }
}`
          }
        ]
      }
    ]
  },
  {
    id: "react-native-esencial",
    title: "React Native Esencial",
    description: "Desarrollo de aplicaciones móviles con React Native",
    level: "intermediate",
    duration: "6-8 semanas",
    modules: [
      {
        id: "react-native-intro",
        title: "Introducción a React Native",
        description: "Fundamentos del desarrollo móvil con React Native",
        duration: "2 semanas",
        type: "theory",
        content: `# Introducción a React Native

React Native permite crear aplicaciones móviles nativas usando React.

## ¿Qué es React Native?
- Framework para desarrollo móvil
- Basado en React
- Código compartido entre iOS y Android
- Rendimiento nativo

## Componentes básicos:

\`\`\`jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function MiPrimeraApp() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>¡Hola React Native!</Text>
            <Text>Mi primera aplicación móvil</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0'
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20
    }
});

export default MiPrimeraApp;
\`\`\`

## Diferencias con React Web:
- **View** en lugar de div
- **Text** para todo el texto
- **StyleSheet** para estilos
- **TouchableOpacity** para botones

## Navegación básica:

\`\`\`jsx
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Details" component={DetailsScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
\`\`\``,
        tasks: [
          {
            id: "react-native-first-app",
            title: "Primera aplicación React Native",
            description: "Crea una aplicación móvil básica",
            difficulty: "medium",
            estimatedTime: "2 horas",
            code: `import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert
} from 'react-native';

function CalculadoraIMC() {
    const [peso, setPeso] = useState('');
    const [altura, setAltura] = useState('');
    const [resultado, setResultado] = useState(null);
    
    const calcularIMC = () => {
        const pesoNum = parseFloat(peso);
        const alturaNum = parseFloat(altura);
        
        if (pesoNum > 0 && alturaNum > 0) {
            const imc = pesoNum / (alturaNum * alturaNum);
            setResultado(imc.toFixed(2));
        } else {
            Alert.alert('Error', 'Ingresa valores válidos');
        }
    };
    
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Calculadora de IMC</Text>
            
            <TextInput
                style={styles.input}
                placeholder="Peso (kg)"
                value={peso}
                onChangeText={setPeso}
                keyboardType="numeric"
            />
            
            <TextInput
                style={styles.input}
                placeholder="Altura (m)"
                value={altura}
                onChangeText={setAltura}
                keyboardType="numeric"
            />
            
            <TouchableOpacity style={styles.boton} onPress={calcularIMC}>
                <Text style={styles.textoBoton}>Calcular IMC</Text>
            </TouchableOpacity>
            
            {resultado && (
                <Text style={styles.resultado}>
                    Tu IMC es: {resultado}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center'
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 15,
        marginBottom: 15,
        borderRadius: 8
    },
    boton: {
        backgroundColor: '#007bff',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center'
    },
    textoBoton: {
        color: 'white',
        fontWeight: 'bold'
    },
    resultado: {
        fontSize: 18,
        textAlign: 'center',
        marginTop: 20,
        fontWeight: 'bold'
    }
});

export default CalculadoraIMC;`
          }
        ]
      }
    ]
  },
  {
    id: "excel-esencial",
    title: "Excel Esencial",
    description: "Fundamentos de Microsoft Excel para análisis de datos",
    level: "beginner",
    duration: "3-4 semanas",
    modules: [
      {
        id: "excel-intro",
        title: "Introducción a Excel",
        description: "Conceptos básicos de hojas de cálculo",
        duration: "1 semana",
        type: "theory",
        content: `# Introducción a Microsoft Excel

Excel es una aplicación de hoja de cálculo que permite organizar, analizar y visualizar datos.

## Conceptos básicos:
- **Libro**: Archivo de Excel (.xlsx)
- **Hoja**: Pestaña dentro del libro
- **Celda**: Intersección de fila y columna (A1, B2, etc.)
- **Rango**: Grupo de celdas (A1:C5)

## Fórmulas básicas:

\`\`\`excel
=SUMA(A1:A10)        // Suma un rango
=PROMEDIO(B1:B5)     // Promedio
=MAX(C1:C20)         // Valor máximo
=MIN(C1:C20)         // Valor mínimo
=CONTAR(D1:D15)      // Contar celdas con números
=CONTARA(E1:E15)     // Contar celdas no vacías
\`\`\`

## Operadores:
- **+** Suma
- **-** Resta
- ***** Multiplicación
- **/** División
- **^** Potencia
- **&** Concatenar texto

## Referencias:
- **A1** - Relativa (cambia al copiar)
- **$A$1** - Absoluta (no cambia)
- **$A1** - Columna absoluta
- **A$1** - Fila absoluta

## Funciones útiles:

\`\`\`excel
=SI(A1>10,"Mayor","Menor")     // Función condicional
=BUSCARV(B1,A1:C10,3,FALSO)   // Búsqueda vertical
=CONCATENAR(A1," ",B1)        // Unir texto
=FECHA(2024,1,15)             // Crear fecha
=HOY()                        // Fecha actual
\`\`\``,
        tasks: [
          {
            id: "excel-budget",
            title: "Crear presupuesto personal",
            description: "Diseña una hoja de cálculo para gestionar gastos mensuales",
            difficulty: "easy",
            estimatedTime: "1.5 horas",
            code: `// Estructura sugerida para el presupuesto:
// A1: "Presupuesto Mensual" (título)
// A3: "Categoría" | B3: "Presupuestado" | C3: "Real" | D3: "Diferencia"
// A4: "Vivienda" | B4: 800 | C4: 750 | D4: =B4-C4
// A5: "Alimentación" | B5: 400 | C5: 450 | D5: =B5-C5
// A6: "Transporte" | B6: 200 | C6: 180 | D6: =B6-C6
// A7: "Entretenimiento" | B7: 150 | C7: 200 | D7: =B7-C7
// A9: "TOTAL" | B9: =SUMA(B4:B7) | C9: =SUMA(C4:C7) | D9: =SUMA(D4:D7)

// Fórmulas adicionales:
// B11: "Porcentaje gastado:" | C11: =C9/B9*100&"%"
// B12: "Estado:" | C12: =SI(D9>=0,"Dentro del presupuesto","Sobrepasado")

// Formato condicional:
// - Celdas en rojo si la diferencia es negativa
// - Celdas en verde si la diferencia es positiva`
          }
        ]
      }
    ]
  },
  {
    id: "word-esencial",
    title: "Word Esencial",
    description: "Fundamentos de Microsoft Word para documentos profesionales",
    level: "beginner",
    duration: "2-3 semanas",
    modules: [
      {
        id: "word-intro",
        title: "Introducción a Word",
        description: "Conceptos básicos de procesamiento de texto",
        duration: "1 semana",
        type: "theory",
        content: `# Introducción a Microsoft Word

Word es un procesador de texto que permite crear documentos profesionales.

## Conceptos básicos:
- **Documento**: Archivo de Word (.docx)
- **Párrafo**: Unidad básica de texto
- **Estilo**: Formato predefinido
- **Plantilla**: Documento base reutilizable

## Formato de texto:
- **Negrita**: Ctrl + B
- **Cursiva**: Ctrl + I
- **Subrayado**: Ctrl + U
- **Tamaño de fuente**: Ctrl + Shift + >
- **Color de texto**: Botón A en la cinta

## Estructura del documento:

### Títulos y subtítulos:
- Usar estilos predefinidos (Título 1, Título 2, etc.)
- Facilita la navegación y tabla de contenidos
- Mantiene consistencia visual

### Listas:
- **Viñetas**: Para elementos sin orden específico
- **Numeración**: Para pasos o elementos ordenados
- **Multinivel**: Para jerarquías complejas

## Herramientas útiles:

### Tabla de contenidos:
1. Aplicar estilos de título
2. Insertar > Tabla de contenidos
3. Actualizar automáticamente

### Revisión:
- **Control de cambios**: Rastrea modificaciones
- **Comentarios**: Notas sin modificar el texto
- **Corrector ortográfico**: F7

### Insertar elementos:
- **Imágenes**: Insertar > Imágenes
- **Tablas**: Insertar > Tabla
- **Formas**: Insertar > Formas
- **Gráficos**: Insertar > Gráfico`,
        tasks: [
          {
            id: "word-professional-doc",
            title: "Crear documento profesional",
            description: "Diseña un informe con formato profesional",
            difficulty: "easy",
            estimatedTime: "2 horas",
            code: `// Estructura del documento profesional:

// 1. PORTADA:
// - Título del documento (Título 1, centrado, tamaño 24)
// - Subtítulo (Título 2, centrado, tamaño 18)
// - Autor y fecha (Normal, centrado)
// - Logo o imagen (opcional)

// 2. TABLA DE CONTENIDOS:
// - Insertar > Tabla de contenidos
// - Usar estilos de título para generar automáticamente

// 3. INTRODUCCIÓN:
// - Título: "1. Introducción" (Título 1)
// - Párrafos con texto justificado
// - Interlineado 1.5

// 4. DESARROLLO:
// - Título: "2. Desarrollo" (Título 1)
// - Subtítulos: "2.1 Análisis", "2.2 Propuesta" (Título 2)
// - Insertar tabla con datos
// - Insertar imagen con pie de foto

// 5. CONCLUSIONES:
// - Título: "3. Conclusiones" (Título 1)
// - Lista con viñetas de puntos clave

// 6. REFERENCIAS:
// - Título: "4. Referencias" (Título 1)
// - Lista numerada de fuentes

// FORMATO GENERAL:
// - Fuente: Calibri 11pt
// - Márgenes: 2.5cm todos los lados
// - Numeración de páginas
// - Encabezado con título del documento
// - Pie de página con fecha`
          }
        ]
      }
    ]
  }
];

export const sampleMarkdown = `# Mi Primer Proyecto: To-Do App

## Objetivo
Crear una aplicación de lista de tareas usando React y JavaScript.

## Requisitos Funcionales
- ✅ Agregar nuevas tareas
- ✅ Marcar tareas como completadas  
- ✅ Eliminar tareas
- ✅ Filtrar tareas (todas, completadas, pendientes)
- ✅ Contador de tareas

## Tecnologías Utilizadas
- **Frontend:** React, JSX, CSS Modules
- **Estado:** useState Hook
- **Persistencia:** localStorage

## Estructura del Proyecto

\`\`\`
src/
├── components/
│   ├── TodoItem.jsx
│   ├── TodoList.jsx
│   └── TodoForm.jsx
├── styles/
│   └── TodoApp.module.css
└── App.jsx
\`\`\`

## Código Base

### Componente Principal
\`\`\`jsx
import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './styles/TodoApp.module.css';

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  // Cargar tareas del localStorage al iniciar
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Guardar tareas en localStorage cuando cambian
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTodos([...todos, newTodo]);
  };

  return (
    <div className="todo-app">
      <h1>Mi Lista de Tareas</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} setTodos={setTodos} filter={filter} />
    </div>
  );
}

export default TodoApp;
\`\`\`

## Tareas de Desarrollo

### Semana 1: Estructura Base
- [ ] Configurar proyecto React
- [ ] Crear componentes básicos
- [ ] Implementar funcionalidad de agregar tareas
- [ ] Estilizado básico con CSS

### Semana 2: Funcionalidades Avanzadas  
- [ ] Marcar tareas como completadas
- [ ] Eliminar tareas
- [ ] Implementar filtros (all, active, completed)
- [ ] Contador de tareas

### Semana 3: Persistencia y UX
- [ ] Guardar en localStorage
- [ ] Añadir animaciones CSS
- [ ] Mejorar diseño responsive
- [ ] Validaciones de formulario

### Semana 4: Testing y Optimización
- [ ] Escribir tests unitarios
- [ ] Optimizar rendimiento
- [ ] Documentar código
- [ ] Deploy en Netlify/Vercel

## Retos Adicionales

### Reto 1: Edición de Tareas
Implementa la funcionalidad para editar tareas existentes.

**Pistas:**
- Agregar estado \`isEditing\` a cada tarea
- Mostrar input cuando esté en modo edición
- Manejar eventos de teclado (Enter, Escape)

### Reto 2: Categorías
Añade la posibilidad de categorizar tareas.

**Funcionalidades:**
- Crear categorías personalizadas
- Asignar color a cada categoría  
- Filtrar por categoría
- Vista de estadísticas por categoría

### Reto 3: Fechas Límite
Implementa fechas límite para las tareas.

**Características:**
- Date picker para seleccionar fecha
- Indicador visual para tareas próximas a vencer
- Notificaciones de tareas vencidas
- Ordenamiento por fecha límite

## Recursos de Apoyo

### Documentación
- [React Docs](https://react.dev/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [CSS-Tricks](https://css-tricks.com/)

### Herramientas
- **Editor:** VS Code con extensiones React
- **DevTools:** React Developer Tools
- **Deployment:** Netlify, Vercel

### Bibliotecas Recomendadas
- **Iconos:** React Icons, Lucide React
- **Fechas:** date-fns, Day.js  
- **Animaciones:** Framer Motion
- **Testing:** Jest, React Testing Library

## Criterios de Evaluación

| Criterio | Peso | Descripción |
|----------|------|-------------|
| Funcionalidad | 40% | Todas las funciones trabajando correctamente |
| Código Limpio | 25% | Organización, comentarios, mejores prácticas |
| UI/UX | 20% | Diseño intuitivo y responsive |
| Testing | 15% | Cobertura de tests y casos edge |

## Reflexión Final

Al completar este proyecto habrás aprendido:
- ✅ Manejo de estado en React
- ✅ Eventos y formularios
- ✅ LocalStorage para persistencia
- ✅ Conditional rendering
- ✅ Manejo de listas y keys
- ✅ CSS Modules y responsive design

**¡Felicidades por completar tu primer proyecto React!**

---

## Próximo Proyecto
**E-commerce con carrito de compras** - Integraremos APIs, ruteo y contexto global.
`;

export const defaultCode = `// Bienvenido a CodeCraft - Tu Editor de Código Integrado
// Aquí puedes practicar JavaScript y React mientras aprendes

// Ejemplo 1: Variables y Funciones
function saludar(nombre) {
    return \`¡Hola \${nombre}! Bienvenido a CodeCraft\`;
}

console.log(saludar("Programador"));

// Ejemplo 2: Array y métodos
const lenguajes = ["JavaScript", "React", "Node.js", "Python"];

console.log("Lenguajes que aprenderás:");
lenguajes.forEach((lenguaje, index) => {
    console.log(\`\${index + 1}. \${lenguaje}\`);
});

// Ejemplo 3: Objeto con métodos
const estudiante = {
    nombre: "Ana",
    nivel: "Principiante",
    proyectosCompletados: 0,
    
    completarProyecto() {
        this.proyectosCompletados++;
        console.log(\`¡Felicidades! Has completado \${this.proyectosCompletados} proyecto(s)\`);
    },
    
    mostrarProgreso() {
        return \`\${this.nombre} - Nivel: \${this.nivel} - Proyectos: \${this.proyectosCompletados}\`;
    }
};

estudiante.completarProyecto();
console.log(estudiante.mostrarProgreso());

// Ejemplo 4: Promesas y async/await (concepto avanzado)
async function simularAprendizaje() {
    console.log("Iniciando proceso de aprendizaje...");
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("📚 Leyendo teoría...");
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("💻 Practicando código...");
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("🎯 ¡Reto completado!");
    
    return "¡Felicidades por tu progreso!";
}

// Ejecutar la simulación
simularAprendizaje().then(mensaje => console.log(mensaje));

// TODO: Aquí puedes escribir tu propio código
// Intenta crear:
// 1. Una función que calcule el área de un círculo
// 2. Un array con tus hobbies y muéstralo en consola
// 3. Un objeto que represente tu perfil de programador

console.log("\\n🚀 ¡Comienza a escribir tu código aquí abajo!");`;