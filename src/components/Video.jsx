import React from 'react'
import LazyImage from './LazyImage'

export default function Video(){
  const mock = 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=80'
  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="relative group rounded-xl overflow-hidden shadow-lg">
            <LazyImage src={mock} alt="video mockup" className="w-full h-64" />
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition">
              <div className="p-4 rounded-full bg-white text-deep shadow-lg"><i className="fa-solid fa-play"></i></div>
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-deep">Төслийн давуу тал</h3>
          <ul className="mt-4 space-y-3 text-gray-600">
            <li className="flex items-start gap-3"><div className="text-primary mt-1"><i className="fa-solid fa-check-circle"></i></div><div>Цаасан гэрээг халж, байгальд ээлтэй шийдэл</div></li>
            <li className="flex items-start gap-3"><div className="text-primary mt-1"><i className="fa-solid fa-shipping-fast"></i></div><div>Иргэд болон хороо хооронд шуурхай мэдээлэл солилцоо</div></li>
            <li className="flex items-start gap-3"><div className="text-primary mt-1"><i className="fa-solid fa-balance-scale"></i></div><div>Ил тод тээврийн тариф, автомат тооцоолол</div></li>
          </ul>
        </div>
      </div>
    </section>
  )
}
