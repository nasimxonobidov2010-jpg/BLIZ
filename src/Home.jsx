import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  History,
  BarChart3,
  Repeat,
  LogOut,
  ChevronLeft,
  ChevronRight,
  TrendingDown
} from 'lucide-react';

function Home() {
  const [isExpanded, setIsExpanded] = useState(true);

  const menu = [
    { path: '/', label: 'Asosiy', icon: <LayoutDashboard size={22} /> },
    { path: '/ombor', label: 'Omborxona', icon: <Package size={22} /> },
    { path: '/tarix', label: 'Savdo tarixi', icon: <History size={22} /> },
    { path: '/hisobot', label: 'Hisobotlar', icon: <BarChart3 size={22} /> },
    { path: '/almashtirilganlar', label: 'Almashtirilganlar', icon: <Repeat size={22} /> },
    { path: '/chiqim', label: 'Chiqim', icon: <TrendingDown size={22} /> },
  ];

  return (
    <div className="flex min-h-screen bg-[#F3F6FF]">
      {/* SIDEBAR - Slate-900 Dizayn */}
      <aside className={`bg-slate-900 text-white flex flex-col sticky top-0 h-screen transition-all duration-300 shadow-2xl ${isExpanded ? 'w-64' : 'w-20'}`}>

        {/* Logo va Toggle */}
        <div className="p-6 flex items-center justify-between">
          {isExpanded && (
            <div className="flex items-center gap-3 animate-in fade-in duration-500">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Package size={18} />
              </div>
              <span className="text-lg font-black tracking-tighter uppercase text-indigo-400">Easy Trade</span>
            </div>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors ${!isExpanded && 'mx-auto'}`}
          >
            {isExpanded ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>

        {/* Navigatsiya */}
        <nav className="flex-1 px-3 space-y-2 mt-4 overflow-y-auto no-scrollbar">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                                flex items-center p-3 rounded-xl font-bold transition-all group relative
                                ${isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                                ${!isExpanded && 'justify-center'}
                            `}
            >
              <div className="min-w-[24px]">{item.icon}</div>

              {isExpanded ? (
                <span className="ml-4 whitespace-nowrap animate-in slide-in-from-left-2 duration-300">
                  {item.label}
                </span>
              ) : (
                // Qisqargan holatda Tooltip
                <div className="absolute left-16 bg-slate-800 text-white px-3 py-1.5 rounded-md text-sm font-medium invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all z-50 shadow-xl border border-slate-700 whitespace-nowrap">
                  {item.label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Chiqish qismi */}
        <div className="p-4 border-t border-slate-800">
          <button className={`flex items-center p-3 w-full rounded-xl font-bold text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-all group relative ${!isExpanded && 'justify-center'}`}>
            <LogOut size={22} />
            {isExpanded && <span className="ml-4">Chiqish</span>}
            {!isExpanded && (
              <div className="absolute left-16 bg-red-500 text-white px-3 py-1.5 rounded-md text-sm font-medium invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all z-50 whitespace-nowrap">
                Chiqish
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* ASOSIY CONTENT */}
      <main className="flex-1 p-8 overflow-y-auto max-h-screen">
        <Outlet />
      </main>
    </div>
  );
}

export default Home;