import React, { useState } from 'react'

const Visibility = () => {

    const [vis,setVis]=useState(false);

    const x=()=>{setVis(prev=>!prev);}

  return (
        <div className='min-w-1/2  border-2 border-amber-100 p-6 min-h-1/3 rounded-4xl'>
      <h1 className='font-semibold text-3xl text-violet-800'>Visibility Card</h1>

      <div className='mt-5'>        
        <button onClick={x} className={`mt-7 p-1 border-amber-50 border-2 ${vis? 'bg-green-500' : 'bg-red-500' }`}>{vis? "Hide Message":"Show message"}</button>
      </div>

      <div className={`min-w-10/12 p-1 mt-6 text-3xl border-2 border-amber-100 bg-amber-50 rounded-lg text-amber-800 ${vis ? 'visible' : 'invisible'}`}>
        Hello , Namaste...
      </div>
      
    </div>
  )
}

export default Visibility
