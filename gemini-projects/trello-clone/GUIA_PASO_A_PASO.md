# 📖 Guía Paso a Paso: Clon de Trello

Sigue esta guía para completar cada una de las tareas.

---

### **Guía para Tarea 1, 3, 4 y 5: Configurar Componentes de DND**

**Objetivo:** Envolver los componentes correctos con los contextos que provee `react-beautiful-dnd`.

1.  **`Board.jsx` (Contexto Principal):**
    *   Importa `DragDropContext`.
    *   Envuelve todo el `return` del componente con `<DragDropContext onDragEnd={onDragEnd}>...</DragDropContext>`.

2.  **`Board.jsx` (Contenedor de Columnas):**
    *   Importa `Droppable`.
    *   Envuelve el `div` que contiene el `.map()` de las columnas con `<Droppable droppableId="all-columns" direction="horizontal" type="column">`.
    *   Recuerda añadir `{...provided.droppableProps}` al `div` y `{provided.placeholder}` dentro de él.

3.  **`Column.jsx` (Contenedor de Tareas):**
    *   Importa `Droppable`.
    *   Envuelve la lista de tareas con `<Droppable droppableId={column.id} type="task">`.

4.  **`Task.jsx` (Tarjeta Individual):**
    *   Importa `Draggable`.
    *   Envuelve todo el componente con `<Draggable draggableId={task.id} index={index}>`.
    *   Añade `{...provided.draggableProps}`, `{...provided.dragHandleProps}` y `ref={provided.innerRef}` al elemento principal de la tarjeta.

---

### **Guía para Tarea 8 y 9: Lógica de `onDragEnd`**

**Objetivo:** Implementar la función principal que actualiza el estado cuando el usuario suelta una tarjeta.

1.  **Abre el archivo:** `src/Board.jsx`.
2.  **Conecta con tu store de Zustand:** Importa la acción que necesitarás para actualizar el estado, ej: `const move = useStore((state) => state.move);`
3.  **Dentro de `onDragEnd(result)`:**
    *   Desestructura `result`: `const { destination, source, draggableId } = result;`
    *   **Validación:** Si no hay `destination`, no hagas nada (`if (!destination) return;`).
    *   **Caso 1: Reordenar en la misma columna.**
        *   `if (destination.droppableId === source.droppableId && destination.index !== source.index)`
        *   Llama a una función en tu store que tome la columna, quite el elemento del `source.index` y lo inserte en el `destination.index`.
    *   **Caso 2: Mover entre columnas.**
        *   `if (destination.droppableId !== source.droppableId)`
        *   Llama a una función en tu store que:
            *   Tome la tarjeta de la columna de origen.
            *   La elimine del array de tareas de la columna de origen.
            *   La inserte en el array de tareas de la columna de destino.

    **Ejemplo de la lógica en el store (Zustand):**
    ```javascript
    // En tu store.js
    moveTask: (source, destination, draggableId) => {
      set(state => {
        const sourceCol = state.columns[source.droppableId];
        const destCol = state.columns[destination.droppableId];
        const sourceTasks = [...sourceCol.tasks];
        const destTasks = [...destCol.tasks];
        const [removed] = sourceTasks.splice(source.index, 1);

        if (source.droppableId === destination.droppableId) {
          // Mover en la misma columna
          sourceTasks.splice(destination.index, 0, removed);
          return { ...state, columns: { ...state.columns, [source.droppableId]: { ...sourceCol, tasks: sourceTasks } } };
        } else {
          // Mover a otra columna
          destTasks.splice(destination.index, 0, removed);
          return { ...state, columns: { ...state.columns, [source.droppableId]: { ...sourceCol, tasks: sourceTasks }, [destination.droppableId]: { ...destCol, tasks: destTasks } } };
        }
      });
    }
    ```

---
*(Esta guía continuaría con explicaciones detalladas para cada una de las 14 tareas)*
