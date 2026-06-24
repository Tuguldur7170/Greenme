import React from 'react'
import ContractForm from '../components/ContractForm'

export default function ContractPage(){
  return (
    <main className="pt-24">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold text-deep">Цахим гэрээ</h2>
        <p className="text-gray-600 mt-2">Гэрээний бүх мэдээллийг эндээс бөглөнө үү.</p>
        <div className="mt-6 bg-white p-6 rounded-xl">
          <ContractForm />
        </div>
      </div>
    </main>
  )
}
