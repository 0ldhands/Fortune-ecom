import React, { useContext } from 'react'
import { Globalstate } from '../App'

const Admin = () => {

    const{check}=useContext(Globalstate)

  return (
    <div>
        <table>
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Title</th>
                    <th>Quantity</th>
                    <th>price</th>
                    <th>Customer name</th>
                    <th>mobile</th>
                    <th>mail</th>
                    <th>address</th>
                </tr>
            </thead>
            <tbody>
                {
                    check.map((cur)=>{
                        return(
                            <tr>
                                <td><img src={cur.image} alt={cur.image} /></td>
                                <td>{cur.title}</td>
                                <td>Quantity</td>
                                <td>{cur.price}</td>
                                <td>{cur.cname}</td>
                                <td>{cur.cmobile}</td>
                                <td>{cur.cmail}</td>
                                <td>{cur.cadd}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
    </div>
  )
}

export default Admin