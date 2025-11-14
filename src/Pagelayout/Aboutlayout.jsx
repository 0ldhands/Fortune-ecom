import React from 'react'
import Header from '../Component/Header'
import Footer from '../Component/Footer'
import { Users, ShoppingBag, ShieldCheck, Truck } from "lucide-react";


const Aboutlayout = () => {
  return (
    <div>
      <Header/>
       
    <div className="min-h-screen bg-gray-50 py-14 px-6">
      
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-10">
        About <span className="text-blue-600">ShopNow</span>
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

        {/* Left - Image */}
        <div className="flex justify-center">
          <img
            src="https://img.freepik.com/free-vector/ecommerce-online-shopping-landing-page_52683-25030.jpg"
            alt="E-commerce"
            className="rounded-2xl shadow-lg w-full max-w-md"
          />
        </div>

        {/* Right - Text */}
        <div className="flex flex-col justify-center">
          <h3 className="text-3xl font-semibold text-gray-800 mb-4">Who We Are</h3>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            ShopNow is your one-stop online store delivering top-quality products
            at unbeatable prices. With thousands of happy customers, we aim to
            create a smooth and enjoyable online shopping experience.
          </p>

          <h4 className="text-xl font-semibold text-gray-800 mb-3">Our Mission</h4>
          <p className="text-gray-600 leading-relaxed mb-6">
            To make online shopping easy, fast, and reliable by offering the
            best products with safe delivery and excellent customer support.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-5">
            <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow">
              <ShoppingBag className="text-blue-600" />
              <p className="font-semibold text-gray-700">Quality Products</p>
            </div>

            <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow">
              <Truck className="text-blue-600" />
              <p className="font-semibold text-gray-700">Fast Delivery</p>
            </div>

            <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow">
              <ShieldCheck className="text-blue-600" />
              <p className="font-semibold text-gray-700">Secure Shopping</p>
            </div>

            <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow">
              <Users className="text-blue-600" />
              <p className="font-semibold text-gray-700">Customer First</p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-6xl mx-auto mt-16">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Meet Our Team
        </h3>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <img
              src="https://randomuser.me/api/portraits/men/11.jpg"
              className="w-28 h-28 mx-auto rounded-full mb-4"
              alt="team"
            />
            <h4 className="font-semibold text-gray-800 text-lg">Rajesh Kumar</h4>
            <p className="text-gray-500 text-sm">Founder / CEO</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              className="w-28 h-28 mx-auto rounded-full mb-4"
              alt="team"
            />
            <h4 className="font-semibold text-gray-800 text-lg">Priya Sharma</h4>
            <p className="text-gray-500 text-sm">Marketing Head</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              className="w-28 h-28 mx-auto rounded-full mb-4"
              alt="team"
            />
            <h4 className="font-semibold text-gray-800 text-lg">Arun Patel</h4>
            <p className="text-gray-500 text-sm">Product Manager</p>
          </div>
        </div>
      </div>
    </div>
      <Footer/>
    </div>
  )
}

export default Aboutlayout