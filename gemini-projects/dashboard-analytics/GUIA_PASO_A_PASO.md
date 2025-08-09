# 📖 Guía Paso a Paso: Dashboard Analytics

Sigue esta guía para completar cada una de las tareas.

---

### **Guía para Tarea 2: Mostrar Métricas Principales**

**Objetivo:** Usar el componente `StatCard` para mostrar las 4 estadísticas más importantes en la parte superior del dashboard.

1.  **Abre el archivo:** `src/pages/Dashboard.jsx`.
2.  **Importa los datos y el componente:**
    ```javascript
    import { mainStats } from '../data/mockData';
    import StatCard from '../components/StatCard';
    ```
3.  **Mapea los datos para renderizar las tarjetas**. Dentro del `return` del componente `Dashboard`, localiza el comentario que indica dónde poner las tarjetas. Usa `.map()` para iterar sobre `mainStats`.

    **Código a añadir:**
    ```jsx
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {mainStats.map((stat) => (
        <StatCard 
          key={stat.title}
          title={stat.title}
          value={stat.value}
          icon={stat.icon} // Asumiendo que el componente StatCard puede renderizar un icono
        />
      ))}
    </div>
    ```

---

### **Guía para Tarea 6: Gráfico de Ventas**

**Objetivo:** Crear un gráfico de líneas que muestre la evolución de las ventas a lo largo del tiempo.

1.  **Abre el archivo:** `src/components/SalesChart.jsx`.
2.  **Importa las herramientas de Recharts y los datos:**
    ```javascript
    import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
    import { salesOverTime } from '../data/mockData';
    ```
3.  **Implementa la estructura del gráfico**. El componente `ResponsiveContainer` es clave para que el gráfico se adapte al tamaño de su contenedor.

    **Código JSX para el `return`:**
    ```jsx
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={salesOverTime}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="sales" stroke="#8884d8" activeDot={{ r: 8 }} />
      </LineChart>
    </ResponsiveContainer>
    ```
    *   **`dataKey`**: Especifica qué campo de tus datos se usará para cada eje y para la línea.
    *   **`stroke`**: Define el color de la línea.

4.  **Usa este componente en `Dashboard.jsx`** para que se muestre en la página principal.

---
*(Esta guía continuaría con explicaciones detalladas para cada una de las 14 tareas)*
