import React from 'react'
import Vision from '../components/Vision'
import Video from '../components/Video'

export default function About(){
  return (
    <main className="pt-24">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-deep">Төслийн тухай</h2>
        <p className="mt-4 text-gray-600">Дэлгэрэнгүй танилцуулга болон төслийн алсын хараа, стратеги.</p>
        <div className="mt-8">
          <Vision />
        </div>
        <div className="mt-8">
          <Video />
        </div>
      </div>
    </main>
  )
}
