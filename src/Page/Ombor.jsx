import React, { useState } from 'react';
import { PackagePlus, Edit3, Trash2, X, Tag, DollarSign, Hash, CheckCircle2, ChevronRight } from 'lucide-react';
import { Package } from 'lucide-react';

const Omborxona = () => {
    const [tovarlar, setTovarlar] = useState([
        { id: 1, nomi: "Jinsi shim (Blue)", miqdori: 45, narxi: "350000" },
        { id: 2, nomi: "Oq ko'ylak (Cotton)", miqdori: 5, narxi: "220000" },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentProduct, setCurrentProduct] = useState({ id: null, nomi: '', narxi: '', miqdori: '' });

    const openAddModal = () => {
        setEditMode(false);
        setCurrentProduct({ id: null, nomi: '', narxi: '', miqdori: '' });
        setIsModalOpen(true);
    };

    const openEditModal = (tovar) => {
        setEditMode(true);
        setCurrentProduct(tovar);
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(editMode ? "YANGILASH:" : "QO'SHISH:", currentProduct);
        setIsModalOpen(false);
    };

    return (
        <div className="p-8 bg-[#F3F6FF] min-h-screen font-sans">
            {/* Sahifa Headeri */}
            <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-5">
                    {/* Ikonka bloki - Sayt rangida */}
                    <div className="p-4 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-100 transition-transform hover:scale-105 cursor-default">
                        <Package size={32} strokeWidth={2.5} />
                    </div>

                    <div>
                        <h2 className="text-4xl font-black text-indigo-950 tracking-tight leading-none">
                            Omborxona
                        </h2>
                        <div className="flex items-center gap-2 mt-2">
                            <span className="h-1 w-6 bg-indigo-500 rounded-full"></span>
                            <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.1em]">
                                Boshqaruv va Inventarizatsiya
                            </p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={openAddModal}
                    className="flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl transition-all shadow-xl shadow-indigo-200 font-bold active:scale-95"
                >
                    <PackagePlus size={20} />
                    Mahsulot qo'shish
                </button>
            </div>

            {/* Jadval */}
            <div className="bg-white rounded-2xl shadow-sm border border-indigo-50/50 overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase font-black tracking-widest">
                            <th className="px-10 py-6">Mahsulot nomi</th>
                            <th className="px-10 py-6 text-center">Holati</th>
                            <th className="px-10 py-6 text-center">Zaxira</th>
                            <th className="px-10 py-6 text-right">Narxi</th>
                            <th className="px-10 py-6 text-center">Amallar</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {tovarlar.map((tovar) => (
                            <tr key={tovar.id} className="hover:bg-indigo-50/30 transition-all group">
                                <td className="px-10 py-6 font-bold text-slate-800">{tovar.nomi}</td>
                                <td className="px-10 py-6 text-center">
                                    <div className={`mx-auto w-fit px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${tovar.miqdori < 10 ? 'bg-rose-50 text-rose-500 border-rose-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                                        {tovar.miqdori < 10 ? 'Kam' : 'Bor'}
                                    </div>
                                </td>
                                <td className="px-10 py-6 text-center font-bold text-slate-600">{tovar.miqdori} ta</td>
                                <td className="px-10 py-6 text-right font-black text-indigo-600">
                                    {Number(tovar.narxi).toLocaleString()} UZS
                                </td>
                                <td className="px-10 py-6 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button onClick={() => openEditModal(tovar)} className="p-2.5 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-all">
                                            <Edit3 size={18} />
                                        </button>
                                        <button className="p-2.5 text-rose-400 hover:bg-rose-50 rounded-lg transition-all">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* MODAL: TO'LIQ INDIGO VA KAMAYTIRILGAN ROUNDED */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/40 backdrop-blur-sm p-4 animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-[450px] rounded-2xl shadow-2xl overflow-hidden border border-white relative animate-in zoom-in duration-300">

                        {/* Form Header: Faqat Indigo */}
                        <div className="p-8 bg-indigo-600 text-white relative overflow-hidden">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                            <div className="relative z-10 flex justify-between items-center">
                                <div>
                                    <h3 className="text-2xl font-black tracking-tight">
                                        {editMode ? "Tahrirlash" : "Yangi Mahsulot"}
                                    </h3>
                                    <p className="text-indigo-100 text-xs mt-1 font-medium opacity-80">
                                        Ma'lumotlarni tekshirib kiriting
                                    </p>
                                </div>
                                <button onClick={() => setIsModalOpen(false)} className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-all border border-white/20">
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Form Body */}
                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="space-y-2">
                                <label className="text-[11px] font-black text-indigo-900/50 uppercase tracking-widest ml-1">Mahsulot nomi</label>
                                <div className="relative group">
                                    <Tag className="absolute left-4 top-3.5 text-indigo-300 group-focus-within:text-indigo-600 transition-colors" size={18} />
                                    <input
                                        required
                                        type="text"
                                        className="w-full pl-11 pr-4 py-3.5 bg-indigo-50/50 border border-indigo-100 focus:border-indigo-500 focus:bg-white rounded-xl outline-none transition-all font-bold text-indigo-900"
                                        placeholder="Masalan: Jinsi shim"
                                        value={currentProduct.nomi}
                                        onChange={(e) => setCurrentProduct({ ...currentProduct, nomi: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-black text-indigo-900/50 uppercase tracking-widest ml-1">Narxi (UZS)</label>
                                    <div className="relative group">
                                        <DollarSign className="absolute left-4 top-3.5 text-indigo-300 group-focus-within:text-indigo-600 transition-colors" size={18} />
                                        <input
                                            required
                                            type="number"
                                            className="w-full pl-11 pr-4 py-3.5 bg-indigo-50/50 border border-indigo-100 focus:border-indigo-500 focus:bg-white rounded-xl outline-none transition-all font-black text-indigo-900"
                                            value={currentProduct.narxi}
                                            onChange={(e) => setCurrentProduct({ ...currentProduct, narxi: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[11px] font-black text-indigo-900/50 uppercase tracking-widest ml-1">Soni</label>
                                    <div className="relative group">
                                        <Hash className="absolute left-4 top-3.5 text-indigo-300 group-focus-within:text-indigo-600 transition-colors" size={18} />
                                        <input
                                            required
                                            type="number"
                                            className="w-full pl-11 pr-4 py-3.5 bg-indigo-50/50 border border-indigo-100 focus:border-indigo-500 focus:bg-white rounded-xl outline-none transition-all font-black text-indigo-900"
                                            value={currentProduct.miqdori}
                                            onChange={(e) => setCurrentProduct({ ...currentProduct, miqdori: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Submit Tugmasi: Faqat Indigo */}
                            <button
                                type="submit"
                                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-lg shadow-xl shadow-indigo-100 transition-all active:scale-[0.97] mt-2 flex items-center justify-center gap-3"
                            >
                                {editMode ? <CheckCircle2 size={20} /> : <PackagePlus size={20} />}
                                {editMode ? "O'zgarishlarni saqlash" : "Omborga qo'shish"}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Omborxona;