import React, { useState } from 'react'
import ContactDecor from '../assets/contact-decor.svg'

export default function Contact(){
  const [statusMsg,setStatusMsg] = useState('')

  function handleSubmit(e){
    e.preventDefault()
    const f = e.target
    const name = f.cname.value.trim()
    const email = f.cemail.value.trim()
    const msg = f.cmsg.value.trim()
    if(!name || !email || !msg){ setStatusMsg('Бүх талбарыг бөглөнө үү'); return }
    // basic email simple validation
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ setStatusMsg('Зөв и-мэйл оруулна уу'); return }
    setStatusMsg('Таны зурвас илгээгдлээ. Баярлалаа')
    f.reset()
    setTimeout(()=>setStatusMsg(''),4000)
  }

  return (
    <section id="contact" className="relative py-16">
      <div className="absolute inset-0 pointer-events-none">
        <img src={ContactDecor} alt="decor" className="w-full h-full object-cover opacity-60 contact-decor-abs" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
        <div className="flex flex-col justify-center">
          <h4 className="text-2xl font-bold text-deep">Холбоо барих</h4>
          <p className="text-gray-700 mt-3 max-w-md">Сэтгэгдэл, асуулт, хамтарсан ажиллах санал байвал бидэнтэй холбоо барина уу. Бид туслахад бэлэн байна.</p>
          <div className="mt-6 text-gray-800">
            <div className="mb-2">Утас: <span className="font-medium">+976 7011-0000</span></div>
            <div className="mb-2">И-мэйл: <span className="font-medium">info@greenme.mn</span></div>
            <div className="mb-2">Хаяг: <span className="font-medium">Улаанбаатар, Монгол</span></div>
          </div>
          <div className="mt-6 flex gap-4">
            <a className="text-deep text-2xl hover:scale-110 transition" href="#"><i className="fa-brands fa-facebook"></i></a>
            <a className="text-deep text-2xl hover:scale-110 transition" href="#"><i className="fa-brands fa-instagram"></i></a>
            <a className="text-deep text-2xl hover:scale-110 transition" href="#"><i className="fa-brands fa-telegram"></i></a>
          </div>
        </div>

        <form id="contactForm" className="bg-white p-6 rounded-2xl glass relative z-10" onSubmit={handleSubmit}>
          <label className="text-sm text-gray-600">Таны нэр</label>
          <input name="cname" placeholder="Таны нэр" className="w-full px-4 py-3 rounded-lg border mt-2" />
          <label className="text-sm text-gray-600 mt-3">И-мэйл</label>
          <input name="cemail" placeholder="И-мэйл" className="w-full px-4 py-3 rounded-lg border mt-2" />
          <label className="text-sm text-gray-600 mt-3">Зурвас</label>
          <textarea name="cmsg" placeholder="Зурвасаа энд бичнэ үү" className="w-full px-4 py-3 rounded-lg border mt-2"></textarea>
          {statusMsg && <div className="mt-3 text-sm text-deep">{statusMsg}</div>}
          <div className="mt-4 flex justify-end">
            <button type="submit" className="px-4 py-2 rounded-lg bg-deep text-white">Илгээх</button>
          </div>
        </form>
      </div>
    </section>
  )
}
