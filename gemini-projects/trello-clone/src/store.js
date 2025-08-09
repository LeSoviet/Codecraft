// TAREA 6: Crea tu store de Zustand aquí
// Debe contener el estado inicial (initialData) y las acciones para mover tareas.
import { create } from 'zustand';
import initialData from './initial-data';

const useStore = create((set) => ({
  ...initialData,
  // Aquí irán tus acciones
}));

export default useStore;
