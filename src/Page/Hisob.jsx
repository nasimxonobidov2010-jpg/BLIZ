import React from 'react';

const Hisob = () => {
  // Kunlik yopilgan hisobotlar (Arxiv)
  const dailyReports = [
    { 
      id: 1, 
      sana: "10.03.2024", 
      jamiSavdo: "4,500,000", 
      miqdori: 12, 
      naqd: "3,000,000", 
      karta: "1,500,000" 
    },
    { 
      id: 2, 
      sana: "09.03.2024", 
      jamiSavdo: "3,200,000", 
      miqdori: 8, 
      naqd: "2,000,000", 
      karta: "1,200,000" 
    },
    { 
      id: 3, 
      sana: "08.03.2024", 
      jamiSavdo: "7,800,000", 
      miqdori: 24, 
      naqd: "5,000,000", 
      karta: "2,800,000" 
    },
  ];

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="max-w-2xl mx-auto">
        
        {/* Sarlavha va Umumiy Balans */}
        <div className="mb-10 text-center">
          <h1 className="text-2xl font-black uppercase tracking-tighter italic text-indigo-900">
            Kunlik Yakunlar
          </h1>
          <p className="text-gray-500 text-sm">Yopilgan savdo kunlari arxivi</p>
        </div>

        {/* Kunlik Hisobot Bloklari */}
        <div className="space-y-4">
          {dailyReports.map((report) => (
            <div 
              key={report.id} 
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-indigo-300 transition-all group"
            >
              {/* Sana va Umumiy Summa */}
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold text-xs">
                    {report.sana.split('.')[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{report.sana}</h3>
                    <p className="text-[11px] text-gray-400 uppercase font-semibold">Smena yopilgan</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-indigo-600 tracking-tight">
                    {report.jamiSavdo} <span className="text-[10px] font-medium text-gray-400">so'm</span>
                  </p>
                </div>
              </div>

              {/* Detallar - Jadval emas, blokli ko'rinish */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-50">
                <div className="text-center">
                  <p className="text-[10px] text-gray-400 uppercase mb-1">Mahsulot</p>
                  <p className="font-bold text-gray-700 text-sm">{report.miqdori} ta</p>
                </div>
                <div className="text-center border-x border-gray-100">
                  <p className="text-[10px] text-gray-400 uppercase mb-1">Naqd</p>
                  <p className="font-bold text-gray-700 text-sm">{report.naqd}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-gray-400 uppercase mb-1">Plastik</p>
                  <p className="font-bold text-gray-700 text-sm">{report.karta}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bo'sh holat */}
        {dailyReports.length === 0 && (
          <div className="text-center py-20 opacity-30 italic">
            Hozircha hisobotlar yo'q
          </div>
        )}

      </div>
    </div>
  );
};

export default Hisob;