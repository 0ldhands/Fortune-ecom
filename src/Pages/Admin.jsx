import React, { useContext } from 'react'
import { Globalstate } from '../App'

const Admin = () => {
  const { check } = useContext(Globalstate)

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Order Details (Admin Panel)
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-lg rounded-lg overflow-hidden">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-3 text-left">Product</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Quantity</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">Customer Name</th>
              <th className="px-4 py-3 text-left">Mobile</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Address</th>
              <th className="px-4 py-3 text-left">Payment</th>
            </tr>
          </thead>

          <tbody>
            {check.map((cur, index) => (
              <tr
                key={index}
                className="border-b hover:bg-gray-100 transition-all"
              >
                <td className="px-4 py-3">
                  <img
                    src={cur.image}
                    alt={cur.title}
                    className="w-14 h-14 object-contain rounded-md"
                  />
                </td>

                <td className="px-4 py-3 text-gray-700">{cur.title}</td>

                <td className="px-4 py-3 text-gray-700">{cur.qnt}</td>

                <td className="px-4 py-3 text-gray-700 font-semibold">
                  ${cur.price}
                </td>

                <td className="px-4 py-3 text-gray-700">{cur.cname}</td>
                <td className="px-4 py-3 text-gray-700">{cur.cmobile}</td>
                <td className="px-4 py-3 text-gray-700">{cur.cmail}</td>
                <td className="px-4 py-3 text-gray-700">
                  {cur.cadd}, {cur.cadd2}
                </td>

                <td className="px-4 py-3 text-gray-700">{cur.cpay}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Admin
