import React from 'react';

const Task = ({ task, index }) => {
  return (
    // TAREA 5: Envuelve esto con Draggable
    <div className="bg-white p-2 mb-2 rounded shadow">
      {task.content}
    </div>
  );
};

export default Task;
