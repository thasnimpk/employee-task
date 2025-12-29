import React from 'react'
import { useNavigate } from "react-router-dom";

function User() {
  const navigate = useNavigate();


  return (

    <section className='bg-gray-500 h-screen w-full flex justify-center items-center'>
      <div className='h-[50%] w-[40%] bg-amber-50 flex items-center justify-center '>
        
        <div className='flex flex-col items-center justify-center w-full h-full gap-3'>
          <label className=' text-gray-500 w-[80%]'>Email</label>
          <input className='bg-gray-300 text-2xl border-2 w-[80%]' type="email" />
          <label className=' text-gray-500 w-[80%]'>Password</label>
          <input className='bg-gray-300 text-2xl border-2 w-[80%]' type="password" />
          <button  onClick={() => navigate("/dep")} className='h-12 w-[80%] bg-blue-900 text-white mt-4 cursor-pointer hover:bg-blue-400'>
            Login
          </button>

        </div>

      </div>
      
 
    </section>
    
    
  )

}

export default User