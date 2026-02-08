import React from 'react';

const SavdoTarixi = () => {
  // Namuna ma'lumotlar (Sana formatini YYYY-MM-DD ko'rinishida saqlash qulay)
  const trades = [
    { id: 1, mahsulot: "Oq ko'ylak (Slim Fit)", vaqt: "14:20", narx: "250,000", sana: "10.03.2024" },
    { id: 2, mahsulot: "Jinsi shim (Classic)", vaqt: "11:05", narx: "380,000", sana: "10.03.2024" },
    { id: 3, mahsulot: "Qora krossovka", vaqt: "18:45", narx: "520,000", sana: "09.03.2024" },
    { id: 4, mahsulot: "Charm kamar", vaqt: "10:15", narx: "120,000", sana: "09.03.2024" },
    { id: 5, mahsulot: "Futbolka (L)", vaqt: "16:30", narx: "95,000", sana: "08.03.2024" },
  ];

  // Ma'lumotlarni sanaga qarab avtomatik guruhlash
  const groupedTrades = trades.reduce((groups, trade) => {
    const date = trade.sana;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(trade);
    return groups;
  }, {});

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen font-sans">
      <div className="max-w-3xl mx-auto">
        
        {/* Sarlavha */}
        <div className="mb-8 border-b border-gray-200 pb-4">
          <h1 className="text-2xl font-black text-gray-800 uppercase">Savdo Tarixi</h1>
          <p className="text-gray-500 text-sm mt-1">Barcha muvaffaqiyatli sotuvlar ro'yxati</p>
        </div>

        {/* Sanalar bo'yicha guruhlangan jadvallar */}
        {Object.keys(groupedTrades).map((date) => (
          <div key={date} className="mb-10">
            {/* Sananing alohida sarlavhasi */}
            <div className="flex items-center mb-4">
              <div className="h-px flex-1 bg-gray-200"></div>
              <span className="px-4 py-1 bg-gray-200 rounded-full text-xs font-bold text-gray-600 uppercase tracking-widest">
                {date}
              </span>
              <div className="h-px flex-1 bg-gray-200"></div>
            </div>

            <div className="bg-white shadow-sm rounded-xl overflow-hidden border border-gray-100">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-gray-400 text-[11px] uppercase tracking-widest">
                    <th className="px-6 py-3 font-semibold">Mahsulot</th>
                    <th className="px-6 py-3 font-semibold text-center">Vaqt</th>
                    <th className="px-6 py-3 font-semibold text-right">Narx</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {groupedTrades[date].map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-gray-800 font-medium">
                        {item.mahsulot}
                      </td>
                      <td className="px-6 py-4 text-gray-500 text-center text-sm">
                        {item.vaqt}
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-gray-900">
                        {item.narx} <span className="text-[10px] text-gray-400 font-normal">UZS</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* Kunlik jami (ixtiyoriy) */}
              <div className="bg-gray-50/50 px-6 py-2 text-right border-t border-gray-100">
                <span className="text-[10px] uppercase text-gray-400 mr-2">Kunlik jami:</span>
                <span className="text-sm font-bold text-gray-700">
                  {groupedTrades[date].reduce((sum, item) => sum + parseInt(item.narx.replace(/,/g, '')), 0).toLocaleString()} so'm
                </span>
              </div>
            </div>
          </div>
        ))}

        {Object.keys(groupedTrades).length === 0 && (
          <div className="text-center py-20 text-gray-400 border-2 border-dashed rounded-2xl">
            Sotuvlar mavjud emas
          </div>
        )}
      </div>
    </div>
  );
};

export default SavdoTarixi;