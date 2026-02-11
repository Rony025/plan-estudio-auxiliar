import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/temario', label: 'Temario' },
  { to: '/pomodoro', label: 'Pomodoro' },
  { to: '/simulacro', label: 'Simulacro' },
  { to: '/flashcards', label: 'Flashcards' },
  { to: '/errores', label: 'Cuaderno de errores' },
];

export default function Sidebar() {
  return (
    <aside className="bg-slate-900 border-r border-slate-800 p-4 md:p-6 md:w-72 w-full md:min-h-screen">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-emerald-400">Auxiliar AGE Pro</h1>
        <p className="text-xs text-slate-400 mt-1">Plan intensivo de 12 semanas</p>
      </div>
      <nav className="grid md:grid-cols-1 grid-cols-2 gap-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg text-sm transition ${
                isActive ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
