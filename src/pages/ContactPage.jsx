import React from 'react'
import Contact from '../components/Contact'

export default function ContactPage(){
  return (
    <main className="pt-24">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold text-deep">Холбоо барих</h2>
        <p className="text-gray-600 mt-2">Асуулт, санал хүсэлт байвал бидэнд илгээнэ үү.</p>
        <div className="mt-6 bg-white p-6 rounded-xl">
          <Contact />
        </div>
      </div>
    </main>
  )
}
