import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import { Saludo } from './Components/saludo.jsx'
import { Padre } from './Components/Padre.jsx'
import { Contador } from './Components/Contador.jsx'
import { Efecto } from './Components/efecto.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>Bienvenidos a REACT</h1>

    <Saludo nombre="José" apellido="Zeta" edad={18} />

    <hr/>

    <Padre />

    <Contador />

    <Efecto />

  </StrictMode>,
)
