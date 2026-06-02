import React from 'react'
import Saludo from './Saludo'
import Contador from './Contador'
import Boton from './Boton'
import ContadorConEfecto from './efecto'


function App() {
  return (
    <div>
      <Saludo nombre="Francine"/>
      <Contador/>
      <Boton/>
      <ContadorConEfecto/>
    </div>
  )
}

export default App