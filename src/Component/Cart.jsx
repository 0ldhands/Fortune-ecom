import React, { useContext, useRef, useState } from 'react'
import { Globalstate } from '../App'
import Tickanimation from './Tickanimation.jsx'

const Cart = () => {
  const { cart, setCart } = useContext(Globalstate)
  const[tog,setTog]=useState(true)

  // remove item handler
  
  const[qnt,setQnt]=useState({select:'',noQnt:1})

  const removeCart=(cur)=>{
    setCart((c)=>c.filter((v)=>v.title!=cur.title))
  }

  return (
    <div>
        {
            tog ?<div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Shopping Cart</h2>

      <div className="overflow-x-auto w-full max-w-5xl shadow-lg rounded-2xl bg-white">
        <table className="min-w-full border border-gray-200 text-center">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="py-3 px-4 border-b">Product</th>
              <th className="py-3 px-4 border-b">Title</th>
              <th className="py-3 px-4 border-b">Price</th>
              <th className="py-3 px-4 border-b">Quantity</th>
              <th className="py-3 px-4 border-b">Action</th>
            </tr>
          </thead>
          <tbody>
            {
              cart.map((cur) => (
                <tr key={cur.id} className="hover:bg-gray-50 transition">
                  <td className="py-3 px-4 border-b flex justify-center">
                    <img
                      src={cur.image}
                      alt={cur.title}
                      className="w-16 h-16 object-contain rounded-lg"
                    />
                  </td>
                  <td className="py-3 px-4 border-b text-gray-800 font-medium">{cur.title}</td>
                  <td className="py-3 px-4 border-b text-green-600 font-semibold">${cur.price}</td>
                  <td className="py-3 px-4 border-b">
                   <div className='flex'> <p className='me-3 p-2 bg-gray-400 rounded-full ' onClick={()=>setQnt({select:cur.title,noQnt:qnt.noQnt+1})}>+</p><input
                      type="number"
                    readOnly
                    value={cur.title==qnt.select ? qnt.noQnt : 1}
                      defaultValue="1"
                      className="w-16 border rounded-lg p-1 text-center focus:ring focus:ring-blue-200 outline-none"
                    />
                    <p className='ms-3 bg-gray-400 rounded-full p-2' onClick={()=>setQnt({select:cur.title,noQnt:qnt.noQnt-1})}>-</p></div>
                  </td>
                  <td className="py-3 px-4 border-b">
                    <button
                      onClick={() =>removeCart(cur)}
                      className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>

      <div className="mt-8">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition" onClick={()=>setTog(!tog)}>
          Checkout
        </button>
      </div>
    </div>:<Checkout/>
        }
    </div>
  )
}

export default Cart


export const Checkout = () => {
    const{cart,check,setCheck}=useContext(Globalstate)

    const[tog,setTog]=useState(true)

    const nameref=useRef('')
    const mobileref=useRef('')
    const mailref=useRef('')
    const add1ref=useRef('')
    const add2ref=useRef('')
  

    const[pay,setPay]=useState('')

    

    const addCheckform=(e)=>{
      const data={
        cname:nameref.current.value,
        cmobile:mobileref.current.value,
        cmail:mailref.current.value,
        cadd:add1ref.current.value,
        cdd2:add2ref.current.value,
        cpay:pay
    }
        e.preventDefault()
        setCheck(cart.map((cur)=>({...cur,...data})))
      
        setTog(!tog)
    }
    
    
  return (
    <div>
        {
            tog ? <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Checkout Details</h2>

      <form className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md" onSubmit={(e)=>addCheckform(e)}>
        {/* Name */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Name</label>
          <input
            type="text"
            ref={nameref}
            placeholder="Enter your name"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Mobile */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Mobile</label>
          <input
            type="text"
            ref={mobileref}
            placeholder="Enter your mobile number"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Mail */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Mail</label>
          <input
            type="email"
            ref={mailref}
            placeholder="Enter your email"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Address 1 */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Address 1</label>
          <input
            type="text"
            ref={add1ref}
            placeholder="Street / Locality"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Address 2 */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Address 2</label>
          <input
            type="text"
            ref={add2ref}
            placeholder="City / State / Pincode"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Payment Options */}
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Payment Method</label>
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input type="radio" name="payment" value="Upi" className="text-blue-500" onChange={(e)=>setPay(e.target.value)} />
              <span>UPI</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="radio" name="payment" value="Card" className="text-blue-500" onChange={(e)=>setPay(e.target.value)} />
              <span>Card</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="radio" name="payment" value="Cash" className="text-blue-500" onChange={(e)=>setPay(e.target.value)}  />
              <span>Cash</span>
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Confirm Order
        </button>
      </form>
    </div> : <Tickanimation/>
        }
    </div>
  )
}
