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
        <li className='inline-block me-10'><Link to='/Home'>Home</Link></li>
        <li className='inline-block me-10'><Link to='/About'>About</Link></li>
        <li className='inline-block me-10'><Link to='/Contact'>Contact</Link></li>
        <li className='inline-block me-10'><Link to='/Setting'>Setting</Link></li>
        <li className='inline-block me-10'><Link to='/Admin'>Admin</Link></li>
      </ul>
      </div>
    </div>
  )
}

export default Header