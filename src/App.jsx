import { useState } from 'react'
import './App.css'

import Header from './assets/component/Header'
import Footer from './assets/component/Footer' 
import { Route, Routes } from 'react-router-dom'

import Allcountries from './assets/component/pages/Allcountries'
import Africa from './assets/component/pages/Africa'
import Oceania from './assets/component/pages/Oceania'
import Asia from './assets/component/pages/Asia'
import Europe from './assets/component/pages/Europe'
import Americas from './assets/component/pages/Americas'
import Antarctic from './assets/component/pages/Antarctic'
import Countrydetails from './assets/component/pages/Countrydetails'

function App() {
  return (
    <>
      {/* Header həmişə yuxarıda qalır */}
      <Header />

      <Routes>
        {/* Ana səhifə və regionlar */}
        <Route path="/" element={<Allcountries />} />
        <Route path="/africa" element={<Africa />} />
        <Route path="/oceania" element={<Oceania />} />
        <Route path="/asia" element={<Asia />} />
        <Route path="/europe" element={<Europe />} />
        <Route path="/americas" element={<Americas />} />
        <Route path="/antarctic" element={<Antarctic />} />
        
        {/* Ölkə detalları üçün dinamik yol */}
        <Route path="/country/:id" element={<Countrydetails />} />
      </Routes>

      {/* DÜZƏLİŞ: <Main /> buradan silindi, çünki o artıq səhifələrə bölünüb */}
      
      {/* Footer həmişə aşağıda qalır */}
      <Footer />
    </>
  )
}

export default App