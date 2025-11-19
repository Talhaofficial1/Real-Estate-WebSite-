import React from 'react'
import { assets } from '../assets/assets'
import { motion } from "framer-motion"

const About = () => {
  return (
    <div className="w-full overflow-x-hidden">  {/* ← FIX */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}         // ← FIXED (100 → 50)
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        id="About"
        className="flex flex-col items-center justify-center text-black mt-8 px-4 py-8 md:px-8 lg:px-20 overflow-hidden"  // ← FIX
      >
        <h1 className="text-3xl font-bold mb-3">
          About{' '}
          <span className="underline text-gray-500 font-normal cursor-pointer">
            Our Brand
          </span>
        </h1>

        <p className="text-gray-500 max-w-xl mb-10 text-sm sm:text-base">
          Passionate About Properties, Dedicated to Your Vision
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 w-full max-w-6xl overflow-hidden"> {/* ← FIX */}
          
          <img
            className="w-full md:w-1/2 max-w-md rounded-lg object-cover"
            src={assets.brand_img}
            alt="Brand"
          />

          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:gap-8 w-full md:w-1/2">

            <div>
              <p className="text-3xl sm:text-4xl font-medium">10+</p>
              <p className="text-gray-500 text-sm sm:text-base">Years Of Excellence</p>
            </div>

            <div>
              <p className="text-3xl sm:text-4xl font-medium">12+</p>
              <p className="text-gray-500 text-sm sm:text-base">Projects Completed</p>
            </div>

            <div>
              <p className="text-3xl sm:text-4xl font-medium">20+</p>
              <p className="text-gray-500 text-sm sm:text-base">Mn. Sq. Ft. Delivery</p>
            </div>

            <div>
              <p className="text-3xl sm:text-4xl font-medium">25+</p>
              <p className="text-gray-500 text-sm sm:text-base">Ongoing Projects</p>
            </div>

            <div className="col-span-2 text-left mt-4 md:mt-6">
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
                Starting with the great name of Allah who is most merciful and the
                most beneficent, starting with the great name of Allah who is most
                merciful and the most beneficent.
              </p>

              <button className="mt-6 sm:mt-8 bg-blue-500 text-white px-6 sm:px-8 py-2 rounded text-sm sm:text-base">
                Learn more
              </button>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default About
