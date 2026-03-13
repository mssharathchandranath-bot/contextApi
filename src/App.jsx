import { useState } from 'react'
import './App.css'
import Home from './Componets/Home'
import Cartpage from './Componets/Cartpage'
import Contextprovider from './Contextapi/Contextprovider'

function App() {

  return (
    <>
    <Contextprovider>

      <Home />
      <Cartpage />
      
    </Contextprovider>
    </>
  )
}

export default App
