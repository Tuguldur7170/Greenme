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
  const [socialLoading,setSocialLoading] = useState(null)
  const [socialMessage,setSocialMessage] = useState('')

  const strength = useMemo(()=>passwordStrength(password),[password])
  const strengthPct = Math.round((strength / 4) * 100)

  function validEmail(e){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) }

  function handleSocialSignIn(provider){
    const label = provider === 'google' ? 'Google' : 'Facebook'
    setSocialLoading(provider)
    setSocialMessage('')

    try {
      const popup = window.open(
        provider === 'google' ? 'https://accounts.google.com/' : 'https://www.facebook.com/login',
        '_blank',
        'width=520,height=700,left=200,top=120'
      )

      if(!popup){
        throw new Error('popup-blocked')
      }

      window.setTimeout(() => {
        setSocialLoading(null)
        setSocialMessage(`${label}-р нэвтрэхийг эхлүүллээ. OAuth холболт бэлэн болсны дараа энэ модалыг автоматаар хаах болно.`)
        onClose()
      }, 800)
    } catch {
      setSocialLoading(null)
      setSocialMessage('Popup блоклогдсон байна. Браузерийн popup blocker-ийг идэвхгүй болгоно уу.')
    }
  }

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

          <div className="mt-4 grid gap-2">
            <button type="button" onClick={()=>handleSocialSignIn('google')} disabled={socialLoading !== null} className="flex items-center justify-center gap-2 rounded border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60">
              <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M21.6 12.23c0-.79-.07-1.54-.2-2.27H12v4.3h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.75 2.98-4.33 2.98-7.55Z"/>
                <path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.24-2.5c-.9.6-2.05.95-3.38.95-2.6 0-4.8-1.76-5.59-4.12H3.07v2.58A10 10 0 0 0 12 22Z"/>
                <path fill="#FBBC05" d="M6.41 13.9A6.02 6.02 0 0 1 6.41 10.1V7.52H3.07a10 10 0 0 0 0 12.76l3.34-2.58Z"/>
                <path fill="#EA4335" d="M12 6.05c1.47 0 2.79.5 3.83 1.49l2.87-2.87A9.95 9.95 0 0 0 12 2a10 10 0 0 0-8.93 5.52l3.34 2.58C7.2 7.81 9.4 6.05 12 6.05Z"/>
              </svg>
              Continue with Google
            </button>
            <button type="button" onClick={()=>handleSocialSignIn('facebook')} disabled={socialLoading !== null} className="flex items-center justify-center gap-2 rounded bg-[#1877F2] px-3 py-2 text-sm font-medium text-white transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:opacity-60">
              <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M13.5 22v-8.75h2.95l.44-3.43H13.5V4.87c0-.99.28-1.67 1.7-1.67h1.82V.16A24.33 24.33 0 0 0 14.3 0c-2.63 0-4.43 1.6-4.43 4.55v2.27H7v3.43h2.87V22h3.63Z"/>
              </svg>
              Continue with Facebook
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-wide text-gray-400">
            <span className="h-px flex-1 bg-gray-200" />
            <span>эсвэл и-мэйлээр</span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          {socialMessage && <div className="mt-3 rounded border border-blue-100 bg-blue-50 px-3 py-2 text-sm text-blue-700">{socialMessage}</div>}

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
