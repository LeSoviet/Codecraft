# ✅ Tareas: Clon de Trello

Completa las siguientes tareas para construir un tablero Kanban funcional con Drag and Drop.

### Parte 1: Configuración del Drag and Drop

- [ ] **Tarea 1:** Envuelve tu tablero (`Board.jsx`) con el componente `DragDropContext` de `react-beautiful-dnd`.
- [ ] **Tarea 2:** Implementa la función `onDragEnd` en `Board.jsx`. Por ahora, solo haz un `console.log` del resultado para entender qué información provee.
- [ ] **Tarea 3:** Convierte el contenedor de las columnas en un `Droppable`. Dale un `droppableId` y no olvides el `placeholder`.
- [ ] **Tarea 4:** Convierte el componente `Column.jsx` en un `Droppable` también, para que pueda recibir tarjetas.
- [ ] **Tarea 5:** Convierte el componente `Task.jsx` en un `Draggable`. Dale un `draggableId` y un `index`.

### Parte 2: Lógica de Reordenamiento

- [ ] **Tarea 6:** Crea un `store` de Zustand (`src/store.js`) para manejar el estado del tablero (las columnas y las tareas).
- [ ] **Tarea 7:** Conecta el componente `Board.jsx` al store para que renderice las columnas y tareas desde el estado global.
- [ ] **Tarea 8:** Implementa la lógica dentro de `onDragEnd` para reordenar tareas **dentro de la misma columna**.
- [ ] **Tarea 9:** Implementa la lógica dentro de `onDragEnd` para mover tareas **entre diferentes columnas**.
- [ ] **Tarea 10:** (Bonus) Implementa la lógica para poder reordenar las propias columnas.

### Parte 3: Interacción y Mejoras

- [ ] **Tarea 11:** Añade un formulario simple en la parte superior de cada columna para poder añadir nuevas tareas.
- [ ] **Tarea 12:** Implementa la función en el store de Zustand para añadir una nueva tarea a una columna específica.
- [ ] **Tarea 13:** Añade un botón para eliminar tareas.
- [ ] **Tarea 14:** Implementa la persistencia del estado en `localStorage` para que el orden del tablero no se pierda al recargar la página.
