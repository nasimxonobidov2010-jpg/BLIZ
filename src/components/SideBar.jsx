import React, { useState } from 'react';
import {
    LayoutDashboard,
    Package,
    History,
    BarChart3,
    Repeat,
    LogOut,
    ChevronLeft,
    ChevronRight,
    TrendingDown,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    const [isExpanded, setIsExpanded] = useState(true);

    // NavLink uchun aktiv va noaktiv klaslar mantiqi
    const navLinkClasses = ({ isActive }) => `
        flex items-center p-3 rounded-xl cursor-pointer transition-all group relative
        ${isActive 
            ? 'bg-indigo-600/20 text-indigo-400 border-r-4 border-indigo-600 shadow-sm' 
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
    `;

    return (
        <div className={`h-screen bg-slate-900 text-white p-4 transition-all duration-300 flex flex-col sticky top-0 ${isExpanded ? 'w-64' : 'w-20'}`}>

            {/* Logo Qismi */}
            <div className="flex items-center justify-between mb-10 px-2">
                {isExpanded && <h1 className="text-xl font-bold tracking-wider text-indigo-400">Easy Trade</h1>}
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors focus:outline-none"
                >
                    {isExpanded ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                </button>
            </div>

            {/* Menyu bandlari */}
            <nav className="flex-1 space-y-2 overflow-y-auto no-scrollbar">

                {/* Asosiy */}
                <NavLink to="/" className={navLinkClasses} end>
                    <div className="min-w-[24px]"><LayoutDashboard size={22} /></div>
                    {isExpanded && <span className="ml-4 font-medium whitespace-nowrap">Asosiy</span>}
                    {!isExpanded && <div className="absolute left-16 bg-slate-800 text-white px-2 py-1 rounded text-sm invisible group-hover:visible z-50">Asosiy</div>}
                </NavLink>

                {/* Omborxona */}
                <NavLink to="/ombor" className={navLinkClasses}>
                    <div className="min-w-[24px]"><Package size={22} /></div>
                    {isExpanded && <span className="ml-4 font-medium whitespace-nowrap">Omborxona</span>}
                    {!isExpanded && <div className="absolute left-16 bg-slate-800 text-white px-2 py-1 rounded text-sm invisible group-hover:visible z-50">Omborxona</div>}
                </NavLink>

                {/* Savdo Tarixi */}
                <NavLink to="/tarix" className={navLinkClasses}>
                    <div className="min-w-[24px]"><History size={22} /></div>
                    {isExpanded && <span className="ml-4 font-medium whitespace-nowrap">Savdo tarixi</span>}
                    {!isExpanded && <div className="absolute left-16 bg-slate-800 text-white px-2 py-1 rounded text-sm invisible group-hover:visible z-50">Savdo tarixi</div>}
                </NavLink>

                {/* Hisobotlar */}
                <NavLink to="/hisobot" className={navLinkClasses}>
                    <div className="min-w-[24px]"><BarChart3 size={22} /></div>
                    {isExpanded && <span className="ml-4 font-medium whitespace-nowrap">Hisobotlar</span>}
                    {!isExpanded && <div className="absolute left-16 bg-slate-800 text-white px-2 py-1 rounded text-sm invisible group-hover:visible z-50">Hisobotlar</div>}
                </NavLink>

                {/* Almashtirilganlar */}
                <NavLink to="/almashtirilganlar" className={navLinkClasses}>
                    <div className="min-w-[24px]"><Repeat size={22} /></div>
                    {isExpanded && <span className="ml-4 font-medium whitespace-nowrap">Almashtirilganlar</span>}
                    {!isExpanded && <div className="absolute left-16 bg-slate-800 text-white px-2 py-1 rounded text-sm invisible group-hover:visible z-50">Almashtirilganlar</div>}
                </NavLink>

                {/* Chiqim */}
                <NavLink to="/chiqim" className={navLinkClasses}>
                    <div className="min-w-[24px]"><TrendingDown size={22} /></div>
                    {isExpanded && <span className="ml-4 font-medium whitespace-nowrap">Chiqim</span>}
                    {!isExpanded && <div className="absolute left-16 bg-slate-800 text-white px-2 py-1 rounded text-sm invisible group-hover:visible z-50">Chiqim</div>}
                </NavLink>

            </nav>

            {/* Chiqish tugmasi */}
            <div className="pt-4 border-t border-slate-800">
                <div className="flex items-center p-3 rounded-xl cursor-pointer hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all group relative">
                    <div className="min-w-[24px]"><LogOut size={22} /></div>
                    {isExpanded && <span className="ml-4 font-medium">Chiqish</span>}
                    {!isExpanded && <div className="absolute left-16 bg-red-500 text-white px-2 py-1 rounded text-sm invisible group-hover:visible z-50">Chiqish</div>}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;