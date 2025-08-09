// TAREA 1: Crea el componente StatCard
// Debe aceptar props: title, value, icon
import React from 'react';

const StatCard = ({ title, value }) => {
  return (
    <div className="bg-slate-800 p-4 rounded-lg">
      <h3 className="text-sm text-slate-400">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
};

export default StatCard;
