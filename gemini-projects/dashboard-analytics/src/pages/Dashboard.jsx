import React from 'react';

const Dashboard = () => {
  return (
    <div className="p-4">
      {/* TAREA 2: Mapea y renderiza las StatCards aquí */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <p className="text-slate-400">Las tarjetas de estadísticas van aquí...</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-slate-800 p-4 rounded-lg">
          <h2 className="font-bold mb-4">Ventas a lo largo del tiempo</h2>
          {/* TAREA 6: Renderiza el SalesChart aquí */}
          <p className="text-slate-400">El gráfico de ventas va aquí...</p>
        </div>
        <div className="bg-slate-800 p-4 rounded-lg">
          <h2 className="font-bold mb-4">Ventas Recientes</h2>
          {/* TAREA 3: Renderiza el componente RecentSales aquí */}
          <p className="text-slate-400">La lista de ventas recientes va aquí...</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
