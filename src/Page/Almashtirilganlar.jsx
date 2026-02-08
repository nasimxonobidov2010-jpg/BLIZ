import React, { useState } from 'react';

// --- 1. MODAL KOMPONENTI (Yangi ma'lumot kiritish uchun) ---
const AlmashtirishModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    eskiNomi: '',
    eskiNarxi: '',
    yangiNomi: '',
    yangiNarxi: '',
  });

  if (!isOpen) return null;

  // Farqni hisoblash: Yangi narx - Eski narx
  const farq = (Number(formData.yangiNarxi) || 0) - (Number(formData.eskiNarxi) || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.eskiNomi || !formData.yangiNomi) return;

    onSave({
      id: Date.now(),
      sana: new Date().toLocaleDateString('uz-UZ'),
      vaqt: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
      qaytarildi: { nomi: formData.eskiNomi, narxi: formData.eskiNarxi },
      berildi: { nomi: formData.yangiNomi, narxi: formData.yangiNarxi },
      farqi: (farq >= 0 ? "+" : "") + farq.toLocaleString()
    });

    // Formani tozalash va yopish
    setFormData({ eskiNomi: '', eskiNarxi: '', yangiNomi: '', yangiNarxi: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm text-gray-800">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 border-b border-gray-100 bg-orange-50 flex justify-between items-center">
          <h2 className="text-lg font-black text-orange-700 uppercase tracking-tight">Almashtirish kiritish</h2>
          <button onClick={onClose} className="text-2xl hover:text-red-500 transition-colors">&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-red-400 uppercase ml-1">Qaytarilgan mahsulot</label>
            <input 
              required
              placeholder="Mahsulot nomi"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:border-red-400 focus:ring-2 focus:ring-red-50"
              onChange={(e) => setFormData({...formData, eskiNomi: e.target.value})}
            />
            <input 
              required
              type="number"
              placeholder="Narxi (so'm)"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:border-red-400 focus:ring-2 focus:ring-red-50"
              onChange={(e) => setFormData({...formData, eskiNarxi: e.target.value})}
            />
          </div>

          <div className="flex justify-center -my-2 opacity-30">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" /></svg>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-green-500 uppercase ml-1">O'rniga berilgan</label>
            <input 
              required
              placeholder="Mahsulot nomi"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:border-green-400 focus:ring-2 focus:ring-green-50"
              onChange={(e) => setFormData({...formData, yangiNomi: e.target.value})}
            />
            <input 
              required
              type="number"
              placeholder="Narxi (so'm)"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:border-green-400 focus:ring-2 focus:ring-green-50"
              onChange={(e) => setFormData({...formData, yangiNarxi: e.target.value})}
            />
          </div>

          <div className="bg-gray-50 p-4 rounded-2xl flex justify-between items-center border border-gray-100">
            <span className="text-xs font-bold text-gray-400 uppercase">Kassa farqi:</span>
            <span className={`text-lg font-black ${farq >= 0 ? "text-green-600" : "text-red-600"}`}>
              {farq.toLocaleString()} so'm
            </span>
          </div>

          <button type="submit" className="w-full py-4 bg-orange-600 text-white font-black rounded-2xl shadow-lg hover:bg-orange-700 transition active:scale-95 uppercase tracking-widest text-sm">
            Saqlash
          </button>
        </form>
      </div>
    </div>
  );
};

// --- 2. ASOSIY SAHIFA KOMPONENTI ---
function Almashtirilganlar() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [exchanges, setExchanges] = useState([
    {
      id: 1,
      sana: "08.02.2024",
      vaqt: "15:30",
      qaytarildi: { nomi: "Jinsi shim (M)", narxi: "350,000" },
      berildi: { nomi: "Jinsi shim (L)", narxi: "380,000" },
      farqi: "+30,000"
    }
  ]);

  const addExchange = (newData) => {
    setExchanges([newData, ...exchanges]);
  };

  const deleteExchange = (id) => {
    if (window.confirm("Ushbu almashtirish tarixini o'chirib tashlamoqchimisiz?")) {
      setExchanges(exchanges.filter(item => item.id !== id));
    }
  };

  return (
    <div className="p-4 md:p-8 bg-[#F9FAFB] min-h-screen font-sans text-gray-800">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter italic">Almashtirishlar</h1>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-1 ml-1 text-orange-600">Store Management</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-gray-900 text-white w-12 h-12 rounded-2xl font-bold shadow-xl hover:bg-orange-600 transition-all flex items-center justify-center hover:rotate-90"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>
          </button>
        </div>

        {/* List of Cards */}
        <div className="space-y-6">
          {exchanges.map((item) => (
            <div key={item.id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 relative group hover:shadow-xl transition-all duration-300">
              
              {/* Chiroyli joylashgan Delete tugmasi */}
              <button 
                onClick={() => deleteExchange(item.id)}
                className="absolute -top-2 -right-2 bg-white text-gray-300 hover:text-red-500 w-9 h-9 rounded-full shadow-md border border-gray-50 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-90 z-10"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>

              <div className="flex justify-between items-center mb-6">
                <span className="bg-gray-100 px-3 py-1 rounded-full text-[10px] font-black text-gray-500 uppercase tracking-widest">{item.sana}</span>
                <span className="text-[10px] font-bold text-gray-300 uppercase italic">{item.vaqt}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <span className="text-[9px] font-black text-red-400 uppercase tracking-tighter">Qaytarildi</span>
                  <p className="font-bold text-gray-800 text-base leading-tight">{item.qaytarildi.nomi}</p>
                  <p className="text-xs text-gray-400 mt-1">{item.qaytarildi.narxi} so'm</p>
                </div>

                <div className="bg-orange-50 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border border-orange-100">
                  <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                </div>

                <div className="flex-1 text-right">
                  <span className="text-[9px] font-black text-green-500 uppercase tracking-tighter">Berildi</span>
                  <p className="font-bold text-gray-800 text-base leading-tight">{item.berildi.nomi}</p>
                  <p className="text-xs text-gray-400 mt-1">{item.berildi.narxi} so'm</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-dashed border-gray-100 flex justify-between items-center">
                <span className="text-[10px] font-bold text-gray-300 uppercase">Kassa farqi</span>
                <span className={`text-sm font-black px-4 py-1.5 rounded-xl ${
                  item.farqi.startsWith('+') ? "bg-green-50 text-green-600" : 
                  item.farqi === "0" ? "bg-gray-50 text-gray-400" : "bg-red-50 text-red-600"
                }`}>
                  {item.farqi} so'm
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {exchanges.length === 0 && (
          <div className="text-center py-32">
            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 opacity-50">
               <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
            </div>
            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">Hozircha hech narsa yo'q</p>
          </div>
        )}

        {/* Modal calling */}
        <AlmashtirishModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSave={addExchange} 
        />
      </div>
    </div>
  );
}

export default Almashtirilganlar;