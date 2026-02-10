import React, { useState } from 'react'

const User_card = () => {
   
    const[role,setRole]=useState("Jr Developer");

    const change=()=>{
        setRole(prev=>"Sr Developer");
    }



  return (
    <div className='min-w-1/2  border-2 border-amber-100 p-6 min-h-1/3 rounded-4xl'>
      <h1 className='font-semibold text-3xl text-violet-800'>User Card</h1>

      <div className='mt-5'>
        <h1 className='text-2xl'>Name:  Dinesh</h1>
        <h1 className='text-2xl'>Role:  {role}</h1>

        <button onClick={change} className='mt-7 p-1 border-amber-50 border-2'>Promote</button>
      </div>
      
    </div>
  )
}

export default User_card
