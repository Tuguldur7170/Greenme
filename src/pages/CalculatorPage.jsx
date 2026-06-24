import React from 'react'
import Calculator from '../components/Calculator'

export default function CalculatorPage(){
  return (
    <main className="pt-24">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold text-deep">Ухаалаг тооцоолуур</h2>
        <p className="text-gray-600 mt-2">Дэлгэрэнгүй тооцоолол болон параметр сонголтууд.</p>
        <div className="mt-6 bg-white p-6 rounded-xl">
          <Calculator />
        </div>
      </div>
    </main>
  )
}
