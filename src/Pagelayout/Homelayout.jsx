import React from 'react'
import Header from '../Component/Header'
import Footer from '../Component/Footer'
import MainContet from '../Component/MainContet'
import Searchbar from '../Component/Searchbar'

const Homelayout = () => {
  return (
    <div>
      <Header/>
      <Searchbar/>
      <MainContet/>
      <Footer/>
    </div>
  )
}

export default Homelayout