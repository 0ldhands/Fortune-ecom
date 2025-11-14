import React from 'react'
import Header from '../Component/Header'
import Footer from '../Component/Footer'
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

const Contactlayout = () => {
  return (
    <div>
      <Header/>
      <div className="min-h-screen bg-gray-50 py-12 px-6">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Contact Us
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

        {/* Left Section - Contact Info */}
        <div className="bg-white p-8 shadow-xl rounded-2xl">
          <h3 className="text-2xl font-semibold mb-4 text-gray-800">Get in Touch</h3>
          <p className="text-gray-600 mb-6">
            Have questions about your order, products, or services?  
            Our team is here to help you 24/7.
          </p>

          {/* Contact Details */}
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Phone className="text-blue-600" />
              <p className="text-gray-700 text-lg">+91 98765 43210</p>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="text-blue-600" />
              <p className="text-gray-700 text-lg">support@shopnow.com</p>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-blue-600" />
              <p className="text-gray-700 text-lg">
                21st Street, Shopping Plaza, New Delhi, India
              </p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5 mt-8">
            <Facebook className="cursor-pointer text-blue-700" size={26} />
            <Instagram className="cursor-pointer text-pink-600" size={26} />
            <Twitter className="cursor-pointer text-blue-400" size={26} />
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <form className="bg-white p-8 shadow-xl rounded-2xl">
          <h3 className="text-2xl font-semibold mb-6 text-gray-800">Send us a message</h3>

          <div className="grid grid-cols-1 gap-5">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              type="text"
              placeholder="Subject"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            ></textarea>
          </div>

          <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
            Send Message
          </button>
        </form>
      </div>

      {/* Map Section */}
      <div className="max-w-6xl mx-auto mt-12 rounded-2xl overflow-hidden shadow-lg">
        <iframe
          className="w-full h-72"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.9957269382!2d77.06889915!3d28.5272803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd2b5ae0aef1%3A0xddaaf8b1e1c44ec!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1712839000000!5m2!1sen!2sin"
          loading="lazy"
          title="location"
        ></iframe>
      </div>
    </div>
      <Footer/>
    </div>
  )
}

export default Contactlayout