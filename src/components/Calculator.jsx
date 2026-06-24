import React, { useState } from 'react'

export default function Calculator(){
  const [type,setType] = useState('area')
  const [area,setArea] = useState('')
  const [staff,setStaff] = useState('')
  const [kg,setKg] = useState(null)
  const [cost,setCost] = useState(null)

  function calc(){
    let kgPerMonth = 0
    if(type==='area'){
      const a = parseFloat(area||0)
      kgPerMonth = a * 0.08 * 30
    } else {
      const s = parseFloat(staff||0)
      kgPerMonth = s * 0.5 * 30
    }
    const rate = 50
    const c = Math.round(kgPerMonth * rate)
    setKg(Math.round(kgPerMonth))
    setCost(c)
    const autoPrice = document.getElementById('autoPrice')
    const priceField = document.getElementById('priceField')
    if(autoPrice) autoPrice.value = c
    if(priceField) priceField.value = c
  }

  function clearAll(){
    setArea(''); setStaff(''); setKg(null); setCost(null);
    const pf = document.getElementById('priceField'); if(pf) pf.value = '';
    const ap = document.getElementById('autoPrice'); if(ap) ap.value = '';
  }

  return (
    <section id="calculator" className="py-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-start">
        <div className="bg-white p-6 rounded-2xl glass accent-shadow">
          <h3 className="text-xl font-semibold text-deep">Ухаалаг тооцоолуур</h3>
          <p className="text-gray-600 mt-2 text-sm">Объектын талбай эсвэл ажилчдын тоогоор сард гарах хогны жишиг хэмжээ болон төсөөлөх зардлыг мэдэх боломжтой.</p>

          <div className="mt-4 space-y-4">
            <div className="flex gap-3">
              <label className="flex items-center gap-2"><input type="radio" name="calcType" value="area" checked={type==='area'} onChange={()=>setType('area')} className="form-radio text-primary"/> Талбай (м2)</label>
              <label className="flex items-center gap-2"><input type="radio" name="calcType" value="staff" checked={type==='staff'} onChange={()=>setType('staff')} className="form-radio text-primary"/> Ажилчид (хүний тоо)</label>
            </div>

            {type==='area' ? (
              <div className="space-y-2">
                <label className="text-sm text-gray-600">Талбай (м2)</label>
                <input value={area} onChange={e=>setArea(e.target.value)} id="area" type="number" min="0" placeholder="100" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/30"/>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-sm text-gray-600">Ажилчдын тоо</label>
                <input value={staff} onChange={e=>setStaff(e.target.value)} id="staff" type="number" min="0" placeholder="10" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/30"/>
              </div>
            )}

            <div className="flex items-center gap-3">
              <button onClick={calc} className="px-4 py-2 rounded-lg bg-deep text-white">Тооцоолох</button>
              <button onClick={clearAll} className="px-4 py-2 rounded-lg bg-white border">Цэвэрлэх</button>
            </div>

            <div id="calcResult" className="mt-4 p-4 bg-mint/40 rounded">
              <div className="text-sm text-gray-700">Сарын хог (жишиг): <span id="wasteKg" className="font-semibold">{kg ?? '—'}</span> кг</div>
              <div className="text-sm text-gray-700 mt-1">Сарын төсөв (жишиг): <span id="wasteCost" className="font-semibold">{cost ?? '—'}</span> ₮</div>
            </div>
          </div>
        </div>

        <aside className="p-6 rounded-2xl glass accent-shadow bg-white">
          <h4 className="font-semibold text-deep">Аюулгүй ажиллагааны анхааруулга</h4>
          <ul className="mt-4 space-y-3 text-gray-600 text-sm">
            <li className="flex gap-2 items-start"><i className="fa-solid fa-circle-exclamation text-primary mt-1"></i><span>Халуун нурам болон шингэн бодис бүү хий.</span></li>
            <li className="flex gap-2 items-start"><i className="fa-solid fa-hand-paper text-primary mt-1"></i><span>Хүнд хувцас болон хамгаалалтын хэрэгсэл ашигла.</span></li>
            <li className="flex gap-2 items-start"><i className="fa-solid fa-recycle text-primary mt-1"></i><span>Ялгалт хийхэд анхаар.</span></li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
