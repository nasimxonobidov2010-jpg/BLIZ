import React, { useState, useEffect } from 'react';

// --- 1. XARAJAT QO'SHISH MODALI ---
const ChiqimModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({ nomi: '', summa: '', tur: 'Boshqa' });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nomi || !formData.summa) return;

    onSave({
      id: Date.now(),
      sana: new Date().toLocaleDateString('uz-UZ'),
      vaqt: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
      ...formData
    });
    setFormData({ nomi: '', summa: '', tur: 'Boshqa' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm text-gray-800">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 border-b border-gray-100 bg-red-50 flex justify-between items-center">
          <h2 className="text-lg font-black text-red-700 uppercase tracking-tight">Yangi xarajat</h2>
          <button onClick={onClose} className="text-2xl hover:text-red-500">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Xarajat nomi</label>
            <input 
              required
              placeholder="Masalan: Do'kon ijarasi"
              className="w-full px-4 py-3 border border-gray-200 rounded-2xl outline-none focus:border-red-400 focus:ring-2 focus:ring-red-50"
              onChange={(e) => setFormData({...formData, nomi: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Summa (so'm)</label>
            <input 
              required
              type="number"
              placeholder="0.00"
              className="w-full px-4 py-3 border border-gray-200 rounded-2xl outline-none focus:border-red-400 focus:ring-2 focus:ring-red-50 text-xl font-bold"
              onChange={(e) => setFormData({...formData, summa: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Kategoriya</label>
            <select 
              className="w-full px-4 py-3 border border-gray-200 rounded-2xl outline-none bg-white"
              onChange={(e) => setFormData({...formData, tur: e.target.value})}
            >
              <option value="Boshqa">Boshqa</option>
              <option value="Ijara">Ijara</option>
              <option value="Oylik">Xodimlar oyligi</option>
              <option value="Ovqat">Tushlik/Ovqat</option>
              <option value="Tovar">Tovar sotib olish</option>
              <option value="Reklama">Reklama</option>
            </select>
          </div>
          <button type="submit" className="w-full py-4 bg-red-600 text-white font-black rounded-2xl shadow-lg hover:bg-red-700 transition active:scale-95 uppercase tracking-widest text-sm">
            Xarajatni tasdiqlash
          </button>
        </form>
      </div>
    </div>
  );
};

// --- 2. ASOSIY SAHIFA ---
function Chiqim() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('chiqimlar');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('chiqimlar', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (newEx) => setExpenses([newEx, ...expenses]);

  const deleteExpense = (id) => {
    if (window.confirm("Ushbu xarajatni o'chirmoqchimisiz?")) {
      setExpenses(expenses.filter(item => item.id !== id));
    }
  };

  const totalSum = expenses.reduce((acc, curr) => acc + Number(curr.summa), 0);

  return (
    <div className="p-4 md:p-8 bg-[#FDFCFB] min-h-screen font-sans text-gray-800">
      <div className="max-w-2xl mx-auto">
        
        {/* Header & Total */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter italic">Chiqimlar</h1>
            <p className="text-red-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Xarajatlar nazorati</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">Umumiy xarajat</p>
            <h2 className="text-3xl font-black text-red-600 tracking-tighter">
              {totalSum.toLocaleString()} <span className="text-sm font-normal">so'm</span>
            </h2>
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full py-4 bg-gray-900 text-white rounded-3xl font-black shadow-xl hover:bg-red-600 transition-all flex items-center justify-center gap-3 mb-10 group"
        >
          <span className="text-xl group-hover:rotate-90 transition-transform">+</span>
          XARAJAT QO'SHISH
        </button>

        {/* List */}
        <div className="space-y-4">
          {expenses.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative group flex items-center justify-between transition-all hover:shadow-md">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 leading-none">{item.nomi}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{item.sana}</span>
                    <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                    <span className="text-[10px] font-bold text-red-400 uppercase">{item.tur}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <p className="text-lg font-black text-gray-900">-{Number(item.summa).toLocaleString()}</p>
                <button 
                  onClick={() => deleteExpense(item.id)}
                  className="text-gray-300 hover:text-red-500 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {expenses.length === 0 && (
          <div className="text-center py-20 bg-white/50 border-2 border-dashed border-gray-200 rounded-[2.5rem]">
            <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Hali xarajatlar yo'q</p>
          </div>
        )}

        <ChiqimModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSave={addExpense} 
        />
      </div>
    </div>
  );
}

export default Chiqim;