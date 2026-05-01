import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import icon from "./assets/iconCirurgia.png"
import './App.css'
import InstrumentoCard from './components/instrumentoCard'
import { instrumentosData } from './data/instrumentosData'

function App() {
  

  return (
    <div id='containerPrinciapl'>
      <div id='containerHeader'>
        <div id='containerIconTitulo'>
          <img style={{width:50}} src={icon} alt="" srcset="" />
          <h1>Codex Instrumental</h1>
        </div>
        
        <div id='containerAbas'>
          <button className='botaoNavegacao'>Diérese</button>
          <button className='botaoNavegacao'>Hemostasia</button>
          <button className='botaoNavegacao'>Preensão</button>
          <button className='botaoNavegacao'>Síntese</button>
        </div>
      </div>

      <div id='containerBody'>
        {
          instrumentosData.map((item) => (
            <InstrumentoCard 
              key={item.id}
              instrumento={item}
            />
          ))
        }
      </div>
    </div>
  )
}

export default App
