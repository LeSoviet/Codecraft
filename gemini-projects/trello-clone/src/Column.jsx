import React from 'react';
import Task from './Task';

const Column = ({ column, tasks }) => {
  return (
    <div className="bg-gray-200 rounded-lg p-2 w-64 flex-shrink-0">
      <h2 className="font-bold mb-2">{column.title}</h2>
      {/* TAREA 4: Envuelve esta lista con Droppable */}
      <div className="min-h-[100px]">
        {tasks.map((task, index) => (
          <Task key={task.id} task={task} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Column;
