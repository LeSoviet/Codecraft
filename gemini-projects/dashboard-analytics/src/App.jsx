import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="bg-slate-900 text-white min-h-screen">
      <header className="p-4 border-b border-slate-700">
        <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
      </header>
      <main>
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
