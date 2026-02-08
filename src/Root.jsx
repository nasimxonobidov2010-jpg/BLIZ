import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Home from './Home'
import Hisob from './Page/Hisob'
import Chiqim from './Page/Chiqim'
import Ombor from './Page/Ombor'
import Asosiy from './Page/Asosiy'
import SavdoTarixi from './Page/SavdoTarixi'
import Almashtirilganlar from './Page/Almashtirilganlar'

function Root() {
  return (
    <Routes>
      {/* Home - bu bizning doimiy Sidebar va Layout qobig'imiz */}
      <Route path="/" element={<Home />}>
        {/* Index - asosiy sahifa (/) bo'lganda ko'rinadi */}
        <Route index element={<Asosiy />} />

        {/* Ichki sahifalar - bular Home ichidagi Outlet o'rniga chiqadi */}
        <Route path='/hisobot' element={<Hisob />} />
        <Route path='/chiqim' element={<Chiqim />} />
        <Route path='/ombor' element={<Ombor />} />
        <Route path='/tarix' element={<SavdoTarixi />} />
        <Route path='/almashtirilganlar' element={<Almashtirilganlar />} />

        {/* Xato yo'l kiritilsa asosiysiga qaytaradi */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default Root