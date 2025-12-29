import React from 'react'

function Dep() {
  return (
    <div className='h-[100vh] w-full  flex justify-center '>
  <div className='h-[100vh] w-[50%] '>
    <label className='flex text-gray-400' htmlFor=""> dep</label>
     <input className='bg-gray-300 text-2xl border-2 w-[50%]' type="dep_name" />
     {/* <option value="">english</option> */}
    <label className='flex text-gray-400' htmlFor=""> describtion</label>
     <input className='bg-gray-300 text-2xl border-2 w-[50%]' type="dep_name" />
  </div>
    </div>
  )
}

export default Dep