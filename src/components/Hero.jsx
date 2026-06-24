import React from 'react'
import LazyImage from './LazyImage'

export default function Hero(){
  const banner = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1400&q=80'
  return (
    <section id="hero" className="pt-24">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 items-center gap-8">
        <div className="py-12">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-deep">Цэвэр орчин – Хариуцлагатай иргэнээс эхэлнэ</h1>
          <p className="mt-4 text-lg text-gray-600">Greenme нь хог хаягдлын менежментийг автоматжуулж, ил тод, хэмнэлттэй, байгальд ээлтэй шийдлүүдийг дэмжинэ.</p>
          <div className="mt-6 flex gap-4">
            <a href="#contract" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-deep text-white hover:bg-primary transition-shadow shadow-md">Цахим гэрээ байгуулах <i className="fa-solid fa-arrow-right ml-1"></i></a>
            <a href="#calculator" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white glass text-deep border border-gray-200">Ухаалаг тооцоолуур турших</a>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
              <div className="p-3 rounded bg-mint text-deep"><i className="fa-solid fa-recycle"></i></div>
              <div>
                <div className="text-sm font-semibold">100% Цаасгүй</div>
                <div className="text-xs text-gray-500">Цахим гэрээнүүд</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
              <div className="p-3 rounded bg-mint text-deep"><i className="fa-solid fa-clock"></i></div>
              <div>
                <div className="text-sm font-semibold">Шуурхай</div>
                <div className="text-xs text-gray-500">Реал-тайм хуваарь</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
              <div className="p-3 rounded bg-mint text-deep"><i className="fa-solid fa-hand-holding-water"></i></div>
              <div>
                <div className="text-sm font-semibold">Ил тод</div>
                <div className="text-xs text-gray-500">Тээврийн мэдээлэл</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl overflow-hidden accent-shadow animate-fade-in">
            <LazyImage src={banner} alt="Eco banner" className="w-full h-96" />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/60 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/90 flex items-center justify-center">
                  <i className="fa-solid fa-leaf"></i>
                </div>
                <div>
                  <div className="font-semibold">Greenme</div>
                  <div className="text-xs opacity-90">Ухаалаг хог менежмент</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
