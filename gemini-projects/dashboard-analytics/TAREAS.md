# ✅ Tareas: Dashboard Analytics

Completa las siguientes tareas para construir un dashboard de análisis de datos completamente funcional.

### Parte 1: Componentes Principales

- [ ] **Tarea 1:** Crea un componente `StatCard.jsx` que acepte un título, un valor y un icono, y lo muestre en una tarjeta estilizada.
- [ ] **Tarea 2:** En `Dashboard.jsx`, utiliza el componente `StatCard` para mostrar las 4 métricas principales (Ingresos Totales, Suscripciones, Ventas, Usuarios Activos) de `mockData.js`.
- [ ] **Tarea 3:** Implementa el componente `RecentSales.jsx` para que muestre una lista de las últimas 5 ventas de los datos de prueba.
- [ ] **Tarea 4:** Crea un componente `UserAvatar.jsx` que muestre la imagen y el nombre de un usuario.
- [ ] **Tarea 5:** Utiliza `UserAvatar.jsx` dentro de `RecentSales.jsx` para mostrar quién realizó cada venta.

### Parte 2: Gráficos con Recharts

- [ ] **Tarea 6:** Implementa el componente `SalesChart.jsx` para mostrar un gráfico de líneas (`LineChart`) con los ingresos por mes (`salesOverTime` en los datos).
- [ ] **Tarea 7:** Añade un `Tooltip` al `SalesChart` para que muestre los detalles cuando el usuario pasa el ratón por encima.
- [ ] **Tarea 8:** Implementa el componente `SubscriptionChart.jsx` para mostrar un gráfico de área (`AreaChart`) con el crecimiento de suscripciones (`subscriptionsByMonth`).
- [ ] **Tarea 9:** Implementa el componente `SalesByCategoryChart.jsx` para mostrar un gráfico de tarta (`PieChart`) con la distribución de ventas por categoría.
- [ ] **Tarea 10:** Haz que el `PieChart` sea interactivo, mostrando el nombre de la categoría al pasar el ratón por encima de cada sección.

### Parte 3: Interactividad y Estado

- [ ] **Tarea 11:** Añade un estado en `Dashboard.jsx` para controlar el rango de fechas seleccionado (ej. "Últimos 30 días", "Últimos 90 días").
- [ ] **Tarea 12:** Implementa los botones o el selector para cambiar este rango de fechas.
- [ ] **Tarea 13:** (Desafío) Filtra los datos que se pasan a los gráficos basándote en el rango de fechas seleccionado. *Nota: Para este ejercicio, puedes simplemente generar datos aleatorios o mostrar/ocultar gráficos para simular el filtrado.*
- [ ] **Tarea 14:** Haz que el layout del dashboard sea responsivo, adaptándose correctamente a pantallas más pequeñas.
