import React, { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Logo from '../assets/logo.svg'
import AuthModal from './AuthModal'

export default function Header(){
  const [mobileOpen,setMobileOpen] = useState(false)
  const [authOpen,setAuthOpen] = useState(false)
  const [active,setActive] = useState('hero')

  const navigate = useNavigate()
  useEffect(()=>{ setActive(window.location.pathname === '/' ? 'home' : window.location.pathname.replace('/','')) },[])
  function goto(path){ setMobileOpen(false); navigate(path) }

  return (
    <>
      <header className="fixed w-full z-40 bg-transparent">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" onClick={(e)=>{e.preventDefault(); goto('hero')}} className="flex items-center gap-3 text-deep font-semibold">
            <img src={Logo} alt="Greenme" className="w-10 h-10" />
            <span className="text-lg">Greenme</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <NavLink to="/" className={({isActive})=>`hover:text-deep transition ${isActive?'font-semibold':''}`}>Нүүр</NavLink>
            <NavLink to="/about" className={({isActive})=>`hover:text-deep transition ${isActive?'font-semibold':''}`}>Төслийн тухай</NavLink>
            <NavLink to="/calculator" className={({isActive})=>`hover:text-deep transition ${isActive?'font-semibold':''}`}>Ухаалаг тооцоолуур</NavLink>
            <NavLink to="/contract" className={({isActive})=>`hover:text-deep transition ${isActive?'font-semibold':''}`}>Цахим гэрээ</NavLink>
            <NavLink to="/contact" className={({isActive})=>`hover:text-deep transition ${isActive?'font-semibold':''}`}>Холбоо барих</NavLink>
          </nav>
          <div className="flex items-center gap-4">
            <button onClick={()=>setAuthOpen(true)} className="hidden md:inline-block px-4 py-2 rounded-lg bg-primary text-white shadow-sm">Нэвтрэх</button>
            <button onClick={()=>setAuthOpen(true)} className="hidden md:inline-block px-4 py-2 rounded-lg border border-primary text-primary">Бүртгүүлэх</button>
            <button onClick={()=>setMobileOpen(v=>!v)} id="mobileMenuBtn" className="md:hidden p-2 rounded-md bg-white/60 glass"><i className="fa-solid fa-bars"></i></button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed top-16 right-6 bg-white rounded-xl p-4 shadow-lg transform transition-transform ${mobileOpen? 'scale-100 opacity-100':'scale-95 opacity-0 pointer-events-none'} md:hidden`}>
        <nav className="flex flex-col gap-3">
          <button onClick={()=>goto('/')} className="px-3 py-2 rounded hover:bg-bg">Нүүр</button>
          <button onClick={()=>goto('/about')} className="px-3 py-2 rounded hover:bg-bg">Төслийн тухай</button>
          <button onClick={()=>goto('/calculator')} className="px-3 py-2 rounded hover:bg-bg">Ухаалаг тооцоолуур</button>
          <button onClick={()=>goto('/contract')} className="px-3 py-2 rounded hover:bg-bg">Цахим гэрээ</button>
          <button onClick={()=>goto('/contact')} className="px-3 py-2 rounded hover:bg-bg">Холбоо барих</button>
          <div className="border-t pt-3 mt-2">
            <button onClick={()=>setAuthOpen(true)} className="w-full px-3 py-2 rounded bg-primary text-white">Нэвтрэх</button>
            <button onClick={()=>setAuthOpen(true)} className="w-full mt-2 px-3 py-2 rounded border">Бүртгүүлэх</button>
          </div>
        </nav>
      </div>

      {authOpen && <AuthModal onClose={()=>setAuthOpen(false)} />}
    </>
  )
}
