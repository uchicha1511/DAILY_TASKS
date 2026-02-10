import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Timer from './components/Timer'
import Card from './components/Card'
import User_card from './components/User_card'
import Visibility from './components/Visibility'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='w-full h-screen bg-zinc-900 text-white  grid grid-cols-2 grid-rows-2 p-10 gap-9 py-20 gap-y-10'>
            <Timer/>
            <Card/>
            <User_card/>
            <Visibility/>
      </div>
      
    </>
  )
}

export default App
