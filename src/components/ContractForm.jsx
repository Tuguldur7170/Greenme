import React, { useState } from 'react'

export default function ContractForm(){
  const [role,setRole] = useState('citizen')
  const [showModal,setShowModal] = useState(false)

  function submit(){
    const name = document.querySelector('[name="name"]').value.trim()
    if(!name){ alert('Нэрийг оруулна уу'); return }
    setShowModal(true)
  }

  return (
    <section id="contract" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold text-deep">Цахим гэрээ</h3>
        <p className="text-gray-600 mt-1">Доорх формыг бөглөж, гэрээний хүсэлтээ илгээнэ үү.</p>

        <div className="mt-6 bg-mint/10 p-6 rounded-2xl grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white p-6 rounded-xl">
            <div className="flex gap-3">
              <button onClick={()=>setRole('citizen')} className={`tabBtn px-4 py-2 rounded-full ${role==='citizen'?'bg-deep text-white':'bg-white text-deep border'}`} data-type="citizen">Иргэн</button>
              <button onClick={()=>setRole('business')} className={`tabBtn px-4 py-2 rounded-full ${role==='business'?'bg-deep text-white':'bg-white text-deep border'}`} data-type="business">ААНБ</button>
            </div>

            <form id="contractForm" className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600">Нэр</label>
                <input name="name" required className="w-full px-4 py-3 rounded-lg border" />
              </div>
              <div>
                <label className="text-sm text-gray-600">Регистрийн дугаар</label>
                <input name="reg" required className="w-full px-4 py-3 rounded-lg border" />
              </div>
              <div>
                <label className="text-sm text-gray-600">Объектын нэр</label>
                <input name="object" className="w-full px-4 py-3 rounded-lg border" />
              </div>
              <div>
                <label className="text-sm text-gray-600">Үйл ажиллагаа</label>
                <select name="activity" className="w-full px-4 py-3 rounded-lg border">
                  <option>Супермаркет</option>
                  <option>Ресторан</option>
                  <option>Үйлдвэр</option>
                  <option>Өөр</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-600">Хаяг</label>
                <input name="address" className="w-full px-4 py-3 rounded-lg border" />
              </div>
              <div>
                <label className="text-sm text-gray-600">Утас</label>
                <input name="phone" className="w-full px-4 py-3 rounded-lg border" />
              </div>
              <div>
                <label className="text-sm text-gray-600">Хороо</label>
                <select name="district" className="w-full px-4 py-3 rounded-lg border">
                  <option>Сонгогдсон</option>
                  <option>Хороо 1</option>
                  <option>Хороо 2</option>
                </select>
              </div>

              {role==='business' && (
                <div id="stampField">
                  <label className="text-sm text-gray-600">ААНБ тамга (demo)</label>
                  <input name="stamp" className="w-full px-4 py-3 rounded-lg border" placeholder="Tamga.png" />
                </div>
              )}

              <div>
                <label className="text-sm text-gray-600">Эхлэх огноо</label>
                <input type="date" name="start" className="w-full px-4 py-3 rounded-lg border" />
              </div>
              <div>
                <label className="text-sm text-gray-600">Дуусах огноо</label>
                <input type="date" name="end" className="w-full px-4 py-3 rounded-lg border" />
              </div>
              <div>
                <label className="text-sm text-gray-600">Гэрээний үнэ (₮)</label>
                <input name="price" id="priceField" readOnly className="w-full px-4 py-3 rounded-lg border bg-gray-100" />
              </div>
              <div>
                <label className="text-sm text-gray-600">Тээвэрлэгчийн холбогдох хүн</label>
                <input name="transporter" className="w-full px-4 py-3 rounded-lg border" />
              </div>

              <div className="md:col-span-2 mt-4 flex justify-end gap-3">
                <button type="button" id="submitContract" onClick={submit} className="px-6 py-3 rounded-lg bg-deep text-white">Гэрээ байгуулах хүсэлт илгээх</button>
              </div>
            </form>
          </div>

          <div className="bg-white p-6 rounded-xl">
            <h4 className="font-semibold">Гэрээний товч үнэ тооцоо</h4>
            <p className="text-sm text-gray-600 mt-2">Тооцоо нь тооцооллын widget-аас ирсэн жишиг үнэ дээр суурилна. Та гарт нь өөрчлөлт оруулж болно.</p>
            <div className="mt-4">
              <label className="text-sm text-gray-600">Автомат тооцоолсон үнэ (₮)</label>
              <input id="autoPrice" className="w-full px-4 py-3 rounded-lg border bg-gray-50" readOnly />
            </div>
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md text-center">
              <div className="text-3xl text-primary"><i className="fa-solid fa-circle-check"></i></div>
              <h4 className="mt-3 font-semibold">Амжилттай илгээгдлээ</h4>
              <p className="text-sm text-gray-600 mt-2">Таны гэрээний хүсэлт бүртгэгдсэн. Бид эргэн холбогдоно.</p>
              <div className="mt-4"><button onClick={()=>setShowModal(false)} className="px-4 py-2 rounded bg-deep text-white">Хаах</button></div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
