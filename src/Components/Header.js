import React from 'react'
import Navbar from './Navbar'
import { assets } from '../assets/assets'
import { motion } from "framer-motion"

const Header = () => {
  return (
    <div
      id="Header"
      className="min-h-screen w-full bg-cover bg-center flex items-center relative overflow-hidden"
      style={{ backgroundImage: `url(${assets.header_img})` }}
    >

      {/* Navbar */}
      <div className="absolute top-0 left-0 w-full z-10">
        <Navbar />
      </div>

      {/* Content */}
      <div className="w-full flex justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
          className="text-center max-w-[90%] mx-auto overflow-hidden"
        >
          <h2 className="text-5xl sm:text-6xl md:text-[85px] font-semibold max-w-3xl mx-auto mb-10 leading-tight">
            Explore homes that fits your dreams
          </h2>

          <div className="mt-5 space-x-6">
            <a href="#Projects" className="border border-white px-8 py-2.5 inline-block">
              Projects
            </a>
            <a href="#Contact" className="border border-blue-500 px-6 py-2.5 bg-blue-500 inline-block">
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Header
