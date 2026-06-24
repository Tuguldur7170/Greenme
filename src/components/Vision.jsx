import React from 'react'

export default function Vision(){
  return (
    <section id="vision" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-deep">Үндсэн зорилго ба шийдэл</h2>
        <p className="text-gray-600 mt-2">Манай зорилго: Хог хаягдлыг технологийн тусламжтайгаар ил тод, хурдан, байгальд ээлтэй системд шилжүүлэх.</p>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-2xl glass accent-shadow">
            <div className="text-3xl text-primary"><i className="fa-solid fa-eye"></i></div>
            <h3 className="mt-4 font-semibold">Алсын хараа</h3>
            <p className="mt-2 text-gray-600 text-sm">100% цаасгүй, ухаалаг хог хүлээн авалтын систем</p>
          </div>
          <div className="p-6 bg-white rounded-2xl glass accent-shadow">
            <div className="text-3xl text-primary"><i className="fa-solid fa-bolt"></i></div>
            <h3 className="mt-4 font-semibold">Бидний шийдэж буй асуудал</h3>
            <p className="mt-2 text-gray-600 text-sm">Хэт их цаасан үйл явц, холбоо муутай тээвэрлэлт, хог хаягдлын ил тод бус байдал</p>
          </div>
          <div className="p-6 bg-white rounded-2xl glass accent-shadow">
            <div className="text-3xl text-primary"><i className="fa-solid fa-seedling"></i></div>
            <h3 className="mt-4 font-semibold">Үр дүн</h3>
            <p className="mt-2 text-gray-600 text-sm">Цэвэр дүүрэг, хэмнэлттэй үйл ажиллагаа, ил тод үйлчилгээ</p>
          </div>
        </div>
      </div>
    </section>
  )
}
