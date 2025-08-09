import React from 'react';
import initialData from './initial-data';
import Column from './Column';

const Board = () => {
  const [boardState, setBoardState] = React.useState(initialData);

  const onDragEnd = (result) => {
    // TAREA 2: Implementa la lógica de onDragEnd aquí
    console.log('Drag ended', result);
  };

  return (
    // TAREA 1: Envuelve esto con DragDropContext
    <div className="flex space-x-4">
      {boardState.columnOrder.map((columnId) => {
        const column = boardState.columns[columnId];
        const tasks = column.taskIds.map((taskId) => boardState.tasks[taskId]);

        return <Column key={column.id} column={column} tasks={tasks} />;
      })}
    </div>
  );
};

export default Board;
