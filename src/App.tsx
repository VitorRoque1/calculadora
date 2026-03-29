import { useState } from 'react'
import './index.css'
import './App.css'
import foto from './assets/logo.png'

interface CalculoPostoProps {
  gasolina: string
  alcool: string
}

function App() {
  const [gasolina, setGasolina] = useState('')
  const [alcool, setAlcool] = useState('')

  return (
    <div className='TituloGasolina'>
      <img src={foto} alt="logo" />

      <Buttons
        gasolina={gasolina}
        alcool={alcool}
        setGasolina={setGasolina}
        setAlcool={setAlcool}
      />

      <CalculoPosto gasolina={gasolina} alcool={alcool} />
    </div>
  )
}

function Buttons({ gasolina, alcool, setGasolina, setAlcool }: any) {
  return (
    <div className='CamposPosto'>
      <input
        placeholder='Gasolina'
        value={gasolina}
        onChange={(e) => setGasolina(e.target.value)}
      />

      <input
        placeholder='Alcool'
        value={alcool}
        onChange={(e) => setAlcool(e.target.value)}
      />
    </div>
  )
}

function CalculoPosto({ gasolina, alcool }: CalculoPostoProps) {
  const [resultado, setResultado] = useState('')

  function calcular() {
    const g = parseFloat(gasolina.replace(',', '.'))
    const a = parseFloat(alcool.replace(',', '.'))

    if (!g || !a) {
      setResultado('Digite valores válidos')
      return
    }

    if (a / g >= 0.7) {
      setResultado('Melhor usar Gasolina')
    } else {
      setResultado('Melhor usar Álcool')
    }
  }

return (
  <div className="ResultadoBox">
    <button className="BotaoCalcular" onClick={calcular}>
      Calcular
    </button>
    <h2>{resultado}</h2>
  </div>
)
}

export default App