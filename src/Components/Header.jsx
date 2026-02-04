import React from 'react'

function Header({search,setSearch}) {
  return (
    <div className='bg-pink-500 p-4 shadow-lg '>
        <div className='max-w-7xl mx-auto flex justify-around items-center'>
            <h1 className="text-3xl font-bold ">Welcome to My Store</h1>
            <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder='Search for Category' className='w-1/2 text-base rounded-md p-3 bg-white focus:outline-none'/>
         
        </div>
    </div>
  )
}

export default Header