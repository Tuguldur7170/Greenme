import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import CalculatorPage from './pages/CalculatorPage'
import ContractPage from './pages/ContractPage'
import ContactPage from './pages/ContactPage'

export default function App(){
  return (
    <BrowserRouter>
      <div className="bg-bg text-txt">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/contract" element={<ContractPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
