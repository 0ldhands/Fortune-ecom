import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { Globalstate } from '../App'

const MainContet = () => {
  const { product, setProduct,cart,setCart } = useContext(Globalstate)

  const[qnt,setQnt]=useState(1)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const getProduct = await axios.get('https://fakestoreapi.com/products')
        setProduct(getProduct.data)
      } catch (error) {
        console.log('Error fetching products:', error)
      }
    }
    fetchProducts()
  }, [setProduct])

  const addCart=(data)=>{
    setCart((cur)=>[...cur,data])
  }

  return (
    <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {product.map((cur) => (
        <div
          key={cur.id}
          className="border rounded-lg shadow-md p-4 flex flex-col items-center hover:shadow-xl transition-shadow"
        >
          <img
            src={cur.image}
            alt={cur.title}
            className="w-32 h-32 object-contain mb-4"
          />
          <div className="text-center">
            <h2 className="text-sm font-semibold mb-2">{cur.title}</h2>
            <p className="text-blue-600 font-bold">${cur.price}</p>
            <button className='bg-blue-500 p-2 m-2 rounded-2xl' onClick={()=>addCart(cur)}>Addcart</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MainContet
