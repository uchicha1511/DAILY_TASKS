import React, { useState } from 'react'

const Card = () => {

          const [name,setName]=useState("Dinesh");

          const set=()=>{
            if(name=="Dinesh")
            setName(prev=>"Dangerous Dinesh(my game name)");
            else
             setName(prev=>"Dinesh");   
          }




  return (
    <div className='min-w-1/2  border-2 border-amber-100 p-6 min-h-1/3 rounded-4xl'>
      <h1 className='font-semibold text-3xl text-violet-800'>Name Card</h1>

      <div className='mt-5'>
        <h1 className='text-2xl'>{name}</h1>
        <button onClick={set} className='mt-7 p-1 border-amber-50 border-2'>Change Name</button>
      </div>
      
    </div>
  )
}

export default Card
