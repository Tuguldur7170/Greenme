import React from 'react'
import Hero from '../components/Hero'
import Vision from '../components/Vision'
import Video from '../components/Video'
import Calculator from '../components/Calculator'
import ContractForm from '../components/ContractForm'
import Contact from '../components/Contact'

export default function Home(){
  return (
    <main>
      <Hero />
      <Vision />
      <Video />
      <Calculator />
      <ContractForm />
      <Contact />
    </main>
  )
}
