# Especialización: DevOps & Cloud

**“El código que no está en producción es solo un pasatiempo. El ingeniero de DevOps es el profesional que construye la autopista segura y automatizada para llevar ese código desde la idea hasta el usuario, a la velocidad del negocio.”**

---

## Introducción: Rompiendo los Muros

Bienvenidos a la especialización en DevOps & Cloud. Históricamente, el desarrollo de software ha estado dividido por un muro: por un lado, los **Desarrolladores (Dev)**, cuyo objetivo es crear nuevas funcionalidades rápidamente; por otro, los de **Operaciones (Ops)**, cuyo objetivo es mantener el sistema estable y fiable. Este conflicto de intereses creaba cuellos de botella, desconfianza y una lentitud exasperante en la entrega de valor.

**DevOps no es una herramienta ni un puesto de trabajo; es una cultura.** Es la filosofía que busca derribar ese muro a través de la colaboración, la automatización y la responsabilidad compartida. El objetivo de DevOps es simple pero revolucionario: permitir que una organización entregue software de alta calidad de forma rápida, frecuente y predecible.

En esta cátedra, se convertirán en los agentes de este cambio cultural. Aprenderán que la infraestructura no es algo que se configura a mano, sino algo que se define como **código**, versionable y reproducible. Dominarán el arte de la **Integración y Entrega Continua (CI/CD)**, creando pipelines que construyen, prueban y despliegan el software automáticamente. Se sumergirán en el mundo del **Cloud Computing**, no como meros usuarios, sino como arquitectos capaces de diseñar y gestionar sistemas elásticos y resilientes en plataformas como AWS o Google Cloud. Prepárense para pensar en sistemas, en automatización y en cómo construir las bases sobre las que operan todas las aplicaciones modernas.

---

## Módulo 1: Cultura y Fundamentos de DevOps

### 1.1. La Cultura C.A.L.M.S.

DevOps se sustenta en cinco pilares conceptuales:

*   **C - Culture (Cultura):** Fomentar la colaboración y la empatía entre los equipos de Dev, Ops, Seguridad y Negocio. Se trata de romper los silos y compartir la responsabilidad por el producto final.
*   **A - Automation (Automatización):** Automatizar todo lo que sea repetitivo y propenso a errores humanos: pruebas, builds, despliegues, configuración de infraestructura.
*   **L - Lean (Metodología Lean):** Enfocarse en entregar valor al cliente de la forma más eficiente posible, eliminando el desperdicio (ej. funcionalidades que nadie usa, procesos manuales lentos).
*   **M - Measurement (Medición):** No se puede mejorar lo que no se mide. Definir y monitorizar métricas clave del proceso de entrega (ej. Frecuencia de Despliegue, Tiempo de Entrega de Cambios) y del rendimiento de la aplicación.
*   **S - Sharing (Compartir):** Compartir el conocimiento, las herramientas y los éxitos (y fracasos) entre todos los equipos para fomentar un ciclo de mejora continua.

### 1.2. Git a Nivel Experto: Estrategias de Ramificación

Un flujo de trabajo de Git bien definido es la base de cualquier práctica de CI/CD.

*   **Git Flow:** Un modelo de ramificación muy estructurado con ramas separadas para `features`, `develop`, `release` y `hotfix`. Es robusto pero puede ser complejo para equipos pequeños.
*   **GitHub Flow / Trunk-Based Development:** Un modelo mucho más simple donde los desarrolladores trabajan en ramas de corta duración que se fusionan directamente a la rama principal (`main` o `trunk`). Fomenta la integración continua y es el preferido por muchos equipos ágiles.
*   **Pull Requests / Merge Requests:** No son solo para fusionar código. Son la herramienta central para la **revisión de código (Code Review)**, un pilar de la calidad del software.

### 1.3. Automatización con Scripts de Shell (Bash)

La línea de comandos de Linux (Bash) es la navaja suiza del ingeniero de DevOps. Aprenderán a escribir scripts para automatizar tareas como la limpieza de logs, la realización de copias de seguridad o la orquestación de despliegues simples.

---

## Módulo 2: CI/CD (Integración y Entrega Continua)

El pipeline de CI/CD es la fábrica automatizada de nuestro software.

### 2.1. El Pipeline Desglosado

1.  **Fase de Commit:** Un desarrollador hace `git push` a una rama.
2.  **Fase de Build (Construcción):** El servidor de CI (ej. GitHub Actions) detecta el cambio, clona el repositorio y construye el artefacto de software (ej. compila el código, crea una imagen de Docker).
3.  **Fase de Test (Prueba):** El servidor de CI ejecuta todas las pruebas automatizadas (unitarias, de integración). Si alguna falla, el pipeline se detiene y notifica al equipo.
4.  **Fase de Deploy (Despliegue):** Si las pruebas pasan, el artefacto se despliega automáticamente en un entorno (ej. `staging` para pruebas manuales, o directamente a `producción`).

### 2.2. GitHub Actions en la Práctica

Definirán pipelines de CI/CD usando archivos YAML directamente en su repositorio de GitHub.

```yaml
# .github/workflows/ci.yml
name: CI Pipeline

on: [push]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout código
        uses: actions/checkout@v3

      - name: Configurar Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.10'

      - name: Instalar dependencias
        run: |
          python -m pip install --upgrade pip
          pip install -r requirements.txt

      - name: Ejecutar pruebas
        run: pytest
```

---

## Módulo 3: Fundamentos de la Nube (Cloud Computing)

La nube no es el ordenador de otro; es un nuevo paradigma para construir y operar sistemas.

### 3.1. Los Pilares del Cloud

*   **Elasticidad:** La capacidad de obtener y liberar recursos de cómputo (servidores, bases de datos) bajo demanda y de forma automática.
*   **Pago por Uso (Pay-as-you-go):** Solo se paga por los recursos que se consumen, transformando el gasto de capital (comprar servidores) en gasto operativo.
*   **Servicios Gestionados:** Los proveedores de la nube ofrecen servicios de alto nivel (bases de datos, colas de mensajes, machine learning) que nos abstraen de la complejidad de su gestión y mantenimiento.

### 3.2. Infraestructura como Código (IaC) con Terraform

**Terraform** es la herramienta estándar para definir y provisionar infraestructura en la nube de forma declarativa y agnóstica al proveedor.

*   **Declarativo vs. Imperativo:** En lugar de escribir los *pasos* para crear un servidor (imperativo), se *declara* el estado final deseado de la infraestructura (declarativo), y Terraform se encarga de averiguar cómo llegar a ese estado.

```hcl
# main.tf

# Configurar el proveedor (en este caso, AWS)
provider "aws" {
  region = "us-east-1"
}

# Declarar un recurso: una máquina virtual EC2
resource "aws_instance" "web_server" {
  ami           = "ami-0c55b159cbfafe1f0" # Imagen de Ubuntu
  instance_type = "t2.micro"

  tags = {
    Name = "ServidorWebEjemplo"
  }
}
```

*   **Flujo de Trabajo de Terraform:**
    1.  `terraform init`: Inicializa el proyecto.
    2.  `terraform plan`: Muestra qué cambios se realizarían para alcanzar el estado deseado.
    3.  `terraform apply`: Aplica los cambios y crea la infraestructura.

---

## Módulo 4: Contenedores y Orquestación a Escala

### 4.1. Docker a Fondo

*   **Optimización de Imágenes:** Aprenderán a crear imágenes de Docker pequeñas y seguras usando técnicas como los **builds multi-etapa** (multi-stage builds) para separar el entorno de construcción del entorno de ejecución.
*   **Docker Compose:** Es la herramienta ideal para definir y ejecutar el entorno de desarrollo local de una aplicación multi-contenedor, asegurando que todos los desarrolladores trabajen con la misma configuración.

### 4.2. Kubernetes (K8s): El Sistema Operativo del Cloud

**Kubernetes** es una plataforma de orquestación de contenedores que automatiza el despliegue, el escalado y la gestión de aplicaciones contenerizadas. Es complejo, pero es el estándar de facto para ejecutar aplicaciones en producción en la nube.

*   **Abstracciones Clave de K8s:**
    *   **Pod:** La unidad de despliegue más pequeña. Es uno o más contenedores que comparten recursos de red y almacenamiento.
    *   **Deployment:** Declara el estado deseado para un conjunto de Pods (ej. "quiero 3 réplicas de mi aplicación web corriendo siempre"). Se encarga del auto-reparado (si un Pod cae, levanta otro).
    *   **Service:** Expone un conjunto de Pods como un único servicio de red con una dirección IP y un DNS estables.
    *   **Ingress:** Gestiona el acceso externo al clúster, enrutando el tráfico HTTP/HTTPS a los Services correspondientes.
*   **Helm:** Es el gestor de paquetes de Kubernetes. Permite empaquetar, compartir y desplegar aplicaciones complejas en un clúster de K8s de forma estandarizada y reutilizable.

### 4.3. Monitoreo y Observabilidad

En un sistema distribuido, no es suficiente saber *si* algo ha fallado, sino *dónde* y *por qué*.

*   **Los Tres Pilares de la Observabilidad:**
    1.  **Logs (Registros):** Eventos discretos que ocurren en un momento del tiempo. Aprenderán a centralizar los logs de todos los contenedores y servicios en una única plataforma (como el **ELK Stack**) para poder buscarlos y analizarlos.
    2.  **Metrics (Métricas):** Agregaciones numéricas a lo largo del tiempo (ej. uso de CPU, latencia de la API, número de peticiones por segundo). Se usan herramientas como **Prometheus** para recolectar las métricas y **Grafana** para visualizarlas en dashboards.
    3.  **Traces (Trazas):** Siguen el recorrido de una única petición a través de todos los microservicios que toca. Son indispensables para depurar problemas de latencia en sistemas distribuidos.

---

## Proyecto Final de Especialización

**Objetivo:** Diseñar y construir un pipeline de CI/CD completo y una infraestructura en la nube para una aplicación real, aplicando todos los principios de DevOps y Cloud Native.

**Enunciado: "Pipeline de Entrega Continua para una Aplicación de Microservicios"**

Utilizando la aplicación de microservicios del proyecto final de la Ruta B del Nivel 4 (o una versión simplificada de la misma), deberán:

1.  **Infraestructura como Código (IaC):**
    *   Escribir un proyecto de **Terraform** que provisione toda la infraestructura necesaria en un proveedor de la nube (AWS o GCP). Esto debe incluir:
        *   Un clúster de **Kubernetes** (EKS en AWS, GKE en GCP).
        *   Una base de datos gestionada (RDS para PostgreSQL, o similar).
        *   Un registro de contenedores privado (ECR o Artifact Registry).

2.  **Pipeline de CI/CD con GitHub Actions:**
    *   Crear un pipeline para cada microservicio que, en cada `push` a la rama `main`:
        1.  Ejecute las pruebas unitarias y de integración.
        2.  Construya una imagen de Docker y la etiquete con el hash del commit.
        3.  Suba la imagen de Docker al registro de contenedores privado.

3.  **Despliegue Continuo con Helm y Kubernetes:**
    *   Crear un **chart de Helm** para cada microservicio.
    *   Añadir un paso al pipeline de CI/CD que, después de subir la imagen, actualice el chart de Helm con la nueva etiqueta de la imagen y realice un `helm upgrade` para desplegar la nueva versión en el clúster de Kubernetes sin tiempo de inactividad (rolling update).

4.  **Observabilidad:**
    *   Desplegar **Prometheus** y **Grafana** en el clúster (pueden usar un chart de Helm existente para esto).
    *   Configurar los servicios para que expongan métricas en un formato que Prometheus pueda recolectar.
    *   Crear un dashboard simple en **Grafana** que muestre métricas clave de la aplicación (ej. número de peticiones, latencia).

El entregable final será el repositorio de GitHub con todo el código (la aplicación, los archivos de Terraform, los workflows de GitHub Actions y los charts de Helm) y una documentación detallada (`README.md`) que explique cómo ejecutarlo todo.