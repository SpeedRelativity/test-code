import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Map from './Map'
import Chatbot from './Chatbot'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Map></Map>
        <Chatbot></Chatbot>
      </div>  
    </>
  )
}

export default App
