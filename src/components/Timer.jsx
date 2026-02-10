import React, { useState } from 'react'

const Timer = () => {
   

  const [score,setScore]=useState(0);

 

  const add=()=>{
    setScore(prev=>prev+1);
  }
  
   const sub=()=>{
    setScore(prev=>prev-1);
  }
  
    const reset=()=>{
    setScore(prev=>0);
  }
  

 


  return (
    <div className='min-w-1/2  border-2 border-amber-100 p-6 min-h-1/3 rounded-4xl'>
       <div>
        <h1 className='font-semibold text-3xl text-violet-800 mb-5'>Counter Card</h1>
         <div><span>{score}</span></div>
         <div className='mt-6 gap-2 flex'>
          <button onClick={add} className='px-2 py-1 bg-green-950' > +

            </button>
            
            <button onClick={sub} className='px-2 py-1 bg-red-900'> -</button>
            
            
            <button onClick={reset} className='px-2 py-1 border-2 border-amber-50'> Reset </button>
         </div>
       </div>
        

      
    </div>
  )
}

export default Timer
