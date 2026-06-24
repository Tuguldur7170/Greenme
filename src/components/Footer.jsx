import React from 'react'
import Logo from '../assets/logo.svg'
import FooterDecor from '../assets/footer-decor.svg'

export default function Footer(){
  return (
    <footer className="relative bg-deep text-white py-12 mt-8 overflow-hidden">
      <div className="absolute inset-x-0 -top-6 pointer-events-none">
        <div className="max-w-6xl mx-auto px-6">
          <img src={FooterDecor} alt="decorative leaves" className="mx-auto block w-full max-w-3xl h-auto opacity-90 footer-decor" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 mt-12">
        <div className="flex items-center gap-3">
          <img src={Logo} alt="Greenme" className="w-10 h-10" />
          <div>© 2026 Greenme Төсөл. Бүх эрх хуулиар хамгаалагдсан.</div>
        </div>
        <div className="text-sm text-white/90">Энэхүү гэрээ нь Монгол Улсын 'Хог хаягдлын тухай хууль'-ийн дагуу зохицуулагдана.</div>
      </div>
    </footer>
  )
}
