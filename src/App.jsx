import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
   
  const [formData,setFormData]=useState({name: 'Dinesh Notla', email: 'notla21bcs1119@iiitkottayam.ac.in', password: 'jhgfdsdm'})
  const [users,setUsers]=useState(
    JSON.parse(localStorage.getItem("users")) || []
  )
   


  const handleSubmit=(e)=>{
    e.preventDefault();
    console.log(formData);
   let arr=[...users, formData]
   setUsers(arr);
   localStorage.setItem("users",JSON.stringify(arr));

    e.reset();

  }
  console.log(formData);
  const {name,email,password}=formData;
  

  const handleChange=(e)=>{
     let {name, value}=e.target;
     setFormData({...formData,[name]: value});  

  }

  return (
    <>
      


     <div>
      <h1>TWB</h1>
      <form action="" onSubmit={handleSubmit}  >
        <input name="name"  type="text" onChange={handleChange} placeholder='name'/>
        <input name="email" type="text" onChange={handleChange} placeholder='email' />
        <input name="password" type="text" onChange={handleChange} placeholder='password' />
        <button>Submit</button>
      </form>
     </div>

     <div className=''>
      Name:{name}
      <br />
      Email:{email}
      <br />

      pswd:{password}
     </div>
    </>
  )
}

export default App
