import React, { useRef, useState, useEffect } from 'react'

export default function LazyImage({ src, alt, className, style }){
  const imgRef = useRef()
  const [visible, setVisible] = useState(false)

  useEffect(()=>{
    if(!imgRef.current) return
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(e=>{ if(e.isIntersecting) { setVisible(true); obs.disconnect(); } })
    })
    obs.observe(imgRef.current)
    return ()=>obs.disconnect()
  },[])

  return (
    <div ref={imgRef} className={className} style={style}>
      {visible ? <img src={src} alt={alt} className="w-full h-full object-cover"/> : <div className="w-full h-full bg-gray-100 animate-pulse"/>}
    </div>
  )
}
