import React, { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Wallet, ShoppingBag, Clock, Tag, ShoppingCart, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Asosiy = () => {
    // Modal holatini boshqarish
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // Forma ma'lumotlari uchun state
    const [formData, setFormData] = useState({
        nomi: '',
        narxi: ''
    });

    // Dummy ma'lumotlar
    const bugungiSavdolar = [
        { id: 1, nomi: "Oq ko'ylak (Slim Fit)", vaqti: "14:20", narxi: "250,000 UZS" },
        { id: 2, nomi: "Qora jinsi shim", vaqti: "13:45", narxi: "400,000 UZS" },
        { id: 3, nomi: "Erkaklar tuflisi (Classic)", vaqti: "12:10", narxi: "650,000 UZS" },
        { id: 4, nomi: "Futbolka (Cotton)", vaqti: "11:30", narxi: "120,000 UZS" },
    ];

    // Formani yuborish funksiyasi
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        
        // Formani tozalash va modalni yopish
        setFormData({ nomi: '', narxi: '' });
        setIsModalOpen(false);
    };

    return (
        <div className="p-6 bg-slate-50 min-h-screen relative">
            {/* Sarlavha qismi */}
            <header className="mb-8">
                <h2 className="text-3xl font-bold text-indigo-800">Easy Trade</h2>
                <p className="text-slate-500">Bugungi savdo ko'rsatkichlari bilan tanishing.</p>
            </header>

            {/* Vidjetlar panjarasi */}
            <div className="grid grid-cols-3 gap-10 mb-10">
                {/* Bugungi Savdo Vidjeti */}
                <div className="w-90 h-43 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-100 text-green-600 rounded-xl">
                            <DollarSign size={24} />
                        </div>
                        <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                            <TrendingUp size={14} className="mr-1" /> +12%
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 font-medium">Bugungi Savdo</p>
                    <h3 className="text-2xl font-bold text-slate-800 mt-1">4,250,000 UZS</h3>
                </div>

                {/* Bugungi Chiqim Vidjeti */}
                <NavLink to={'/chiqim'} >
                    <div className="w-90 h-43 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-red-100 text-red-600 rounded-xl">
                                <Wallet size={24} />
                            </div>
                            <span className="flex items-center text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">
                                <TrendingDown size={14} className="mr-1" /> -5%
                            </span>
                        </div>
                        <p className="text-sm text-slate-500 font-medium">Bugungi Chiqim</p>
                        <h3 className="text-2xl font-bold text-slate-800 mt-1">850,000 UZS</h3>
                    </div>
                </NavLink>

                {/* Qo'shimcha: Foyda */}
                <NavLink to={'/hisobot'}>
                    <div className="w-90 h-43 bg-indigo-600 p-6 rounded-2xl shadow-lg shadow-indigo-200 text-white">
                        <div className="flex items-center justify-between mb-4 text-indigo-100">
                            <p className="text-sm font-medium">Sof Foyda</p>
                            <TrendingUp size={20} />
                        </div>
                        <h3 className="text-2xl font-bold mt-1">3,400,000 UZS</h3>
                        <div className="mt-7 h-1 w-full bg-indigo-400/30 rounded-full overflow-hidden">
                            <div className="h-full bg-white w-[75%]"></div>
                        </div>
                    </div>
                </NavLink>
            </div>

            {/* Sotilgan mahsulotlar ro'yxati (Jadval) */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                            <ShoppingBag size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">Bugun sotilgan mahsulotlar</h3>
                    </div>

                    {/* Savdo qilish tugmasi (Modalni ochadi) */}
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl transition-all shadow-md active:scale-95"
                    >
                        <ShoppingCart size={18} />
                        <span className="font-semibold text-sm">Savdo qilish</span>
                    </button>
                </div>

                <div className="w-full">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 text-slate-400 text-xs uppercase tracking-wider font-semibold">
                                <th className="px-8 py-4"><span className="flex items-center gap-2"><Tag size={14} /> Mahsulot nomi</span></th>
                                <th className="px-8 py-4"><span className="flex items-center gap-2"><Clock size={14} /> Sotilgan vaqti</span></th>
                                <th className="px-8 py-4 text-right"><span className="flex items-center gap-2 justify-end"><DollarSign size={14} /> Narxi</span></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {bugungiSavdolar.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/80 transition-all group">
                                    <td className="px-8 py-4 text-slate-700 font-medium group-hover:text-indigo-600">{item.nomi}</td>
                                    <td className="px-8 py-4 text-slate-500 text-sm">{item.vaqti}</td>
                                    <td className="px-8 py-4 text-right">
                                        <span className="font-bold text-slate-800">{item.narxi}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* --- SAVDO QILISH MODALI --- */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
                    <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-200">
                        {/* Modal Header */}
                        <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                            <h3 className="text-xl font-bold text-slate-800">Yangi savdo qo'shish</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Modal Form */}
                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2 italic">Kiyim nomi</label>
                                <div className="relative">
                                    <Tag className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                    <input 
                                        required
                                        type="text" 
                                        placeholder="Masalan: Jinsi shim"
                                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                        value={formData.nomi}
                                        onChange={(e) => setFormData({...formData, nomi: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2 italic">Kiyim narxi (UZS)</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                    <input 
                                        required
                                        type="number" 
                                        placeholder="0.00"
                                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                        value={formData.narxi}
                                        onChange={(e) => setFormData({...formData, narxi: e.target.value})}
                                    />
                                </div>
                            </div>

                            <button 
                                type="submit"
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-100 transition-all active:scale-[0.98]"
                            >
                                Ma'lumotni jo'natish
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Asosiy;