import React from 'react'
import { Link} from 'react-router-dom'

const Header = () => {
  
  return (
    <div className='flex justify-between m-2 bg-blue-500 p-5 rounded-2xl'>
      <div>
        <h1>Ecommerce</h1>
      </div>
      <div>
        <ul>
        <li className='inline-block me-10'>Home</li>
        <li className='inline-block me-10'>About</li>
        <li className='inline-block me-10'>Contact</li>
        <li className='inline-block me-10'>Setting</li>
        <li className='inline-block me-10'><Link to='/Admin'>Admin</Link></li>
      </ul>
      </div>
    </div>
  )
}

export default Header