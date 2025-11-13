import React from 'react'
import { LuShoppingCart } from "react-icons/lu";
import { useNavigate } from 'react-router-dom';

const Searchbar = () => {

  const navi=useNavigate()

  return (
    <div className="flex justify-around items-center  mx-auto mt-4">
      <div>
        <input
        type="text"
        placeholder="Search..."
        className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-r-md hover:bg-blue-600 transition-colors">
        Submit
      </button>
      </div>
      <div className='bg-blue-500 p-2 rounded-full text-white'>
      <LuShoppingCart size={25} onClick={()=>navi('/Cart')}/>
      </div>
    </div>
  )
}

export default Searchbar
