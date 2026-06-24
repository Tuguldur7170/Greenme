import React, { useState, useMemo } from 'react'

function passwordStrength(p){
  let score = 0
  if(!p) return 0
  if(p.length >= 8) score += 1
  if(/[A-Z]/.test(p)) score += 1
  if(/[0-9]/.test(p)) score += 1
  if(/[^A-Za-z0-9]/.test(p)) score += 1
  return score
}

export default function AuthModal({ onClose }){
  const [tab,setTab] = useState('login')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [confirm,setConfirm] = useState('')
  const [phone,setPhone] = useState('')
  const [showPwd,setShowPwd] = useState(false)

  const strength = useMemo(()=>passwordStrength(password),[password])
  const strengthPct = Math.round((strength / 4) * 100)

  function validEmail(e){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) }

  function submit(e){
    e.preventDefault()
    // inline validation
    const errors = []
    if(!validEmail(email)) errors.push('Зөв и-мэйл оруулна уу')
    if(password.length < 8) errors.push('Нууц үг дор хаяж 8 тэмдэгт байх ёстой')
    if(tab==='register' && password !== confirm) errors.push('Нууц үг хоорондоо таарахгүй байна')
    if(phone && !/^\d{8,}$/.test(phone.replace(/[^0-9]/g,''))) errors.push('Утасны дугаар зөв оруулна уу (тоо мөрт))')
    if(errors.length){ alert(errors.join('\n')); return }

    // simulate auth success
    if(tab==='login') alert('Нэвтэрлээ (demo)')
    else alert('Бүртгэл амжилттай (demo)')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl w-full max-w-md p-6 modal-appear">
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-semibold">{tab==='login' ? 'Нэвтрэх' : 'Бүртгүүлэх'}</h4>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><i className="fa-solid fa-xmark"></i></button>
        </div>

        <div className="mt-3">
          <div className="flex gap-2">
            <button onClick={()=>setTab('login')} className={`px-3 py-1 rounded ${tab==='login'?'bg-deep text-white':'bg-gray-100'}`}>Нэвтрэх</button>
            <button onClick={()=>setTab('register')} className={`px-3 py-1 rounded ${tab==='register'?'bg-deep text-white':'bg-gray-100'}`}>Бүртгүүлэх</button>
          </div>

          <form onSubmit={submit} className="mt-4 grid gap-3">
            <label className="text-sm text-gray-600">И-мэйл</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} required placeholder="И-мэйл" className="w-full px-3 py-2 rounded border" />

            <label className="text-sm text-gray-600">Нууц үг</label>
            <div className="relative">
              <input value={password} onChange={e=>setPassword(e.target.value)} required type={showPwd? 'text':'password'} placeholder="Нууц үг" className="w-full px-3 py-2 rounded border pr-10" />
              <button type="button" onClick={()=>setShowPwd(s=>!s)} className="absolute right-2 top-2 text-gray-500">
                <i className={`fa-solid ${showPwd? 'fa-eye-slash':'fa-eye'}`}></i>
              </button>
            </div>
            {tab==='register' && (
              <>
                <label className="text-sm text-gray-600">Нууц үг давтах</label>
                <input value={confirm} onChange={e=>setConfirm(e.target.value)} required type={showPwd? 'text':'password'} placeholder="Нууц үг давтах" className="w-full px-3 py-2 rounded border pr-10" />

                <label className="text-sm text-gray-600">Утас (сонголттой)</label>
                <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Утасны дугаар" className="w-full px-3 py-2 rounded border" />

                <div className="mt-2">
                  <div className="h-2 bg-gray-100 rounded overflow-hidden">
                    <div style={{width: `${strengthPct}%`}} className={`h-full ${strengthPct<50? 'bg-red-400': strengthPct<80? 'bg-yellow-400':'bg-primary'}`}></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Нууц үгийн хүч: {['','Сул','Дунд','Сайн','Маш сайн'][strength]}</div>
                  <div className="text-xs mt-1">
                    {password.length>0 && password.length < 8 && (<div className="text-red-500">Нууц үг дор хаяж 8 тэмдэгт байх ёстой</div>)}
                    {confirm.length>0 && password !== confirm && (<div className="text-red-500">Нууц үг давталт таарахгүй байна</div>)}
                  </div>
                </div>
              </>
            )}

            <div className="flex justify-end gap-2 mt-2">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded border">Цуцлах</button>
              <button type="submit" disabled={tab==='register' && (password.length<8 || password!==confirm)} className="px-4 py-2 rounded bg-deep text-white disabled:opacity-50">{tab==='login'?'Нэвтрэх':'Бүртгүүлэх'}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
