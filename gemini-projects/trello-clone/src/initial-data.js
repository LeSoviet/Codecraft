const initialData = {
  tasks: {
    'task-1': { id: 'task-1', content: 'Configurar el proyecto' },
    'task-2': { id: 'task-2', content: 'Crear las columnas' },
    'task-3': { id: 'task-3', content: 'Implementar el drag and drop' },
    'task-4': { id: 'task-4', content: 'Añadir persistencia de datos' },
  },
  columns: {
    'column-1': {
      id: 'column-1',
      title: 'Por Hacer',
      taskIds: ['task-1', 'task-2', 'task-3', 'task-4'],
    },
    'column-2': {
      id: 'column-2',
      title: 'En Progreso',
      taskIds: [],
    },
    'column-3': {
      id: 'column-3',
      title: 'Hecho',
      taskIds: [],
    },
  },
  // Facilitate reordering of the columns
  columnOrder: ['column-1', 'column-2', 'column-3'],
};

export default initialData;
