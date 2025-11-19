import React from 'react'
import { assets, projectsData } from '../assets/assets'
import { motion } from "framer-motion"

const Projects = () => {
  return (
    <div className="w-full overflow-x-hidden">  {/* 🔥 FIX */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}         // 🔥 FIX: -200 → -80
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        id='Projects'
        className='w-full py-8 px-5 mt-8 mb-16 md:py-18 lg:py-12 mx-auto overflow-hidden'
      >

        <h1 className='text-center font-bold text-black text-2xl sm:text-4xl'>
          Projects 
          <span className='px-2 underline underline-offset-4 font-light'>
            Completed
          </span>
        </h1>

        <p className='text-center text-gray-400 max-w-80 mb-16 mx-auto'>
          Crafting spaces, Building legacy — explore Our Portfolio
        </p>

        {/* -------- PROJECTS HORIZONTAL SLIDER -------- */}
        <div className="relative overflow-hidden"> {/* 🔥 FIX */}

          <div
            className="
              flex gap-5
              overflow-x-auto overflow-y-hidden
              px-4 py-3
              scroll-smooth
              snap-x snap-mandatory
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            {projectsData.map((project, index) => (
              <div
                key={index}
                className="
                  relative snap-center shrink-0
                  w-64 h-44 md:w-80 md:h-52 lg:w-96 lg:h-60
                  rounded-xl overflow-hidden
                  bg-gray-200 shadow-md
                  hover:shadow-xl
                  transition-all duration-300 ease-in-out
                  transform hover:scale-105
                "
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />

                {/* Overlay */}
                <div
                  className="
                    absolute bottom-0 left-0 w-full
                    bg-black/60 text-white
                    px-3 py-2
                    flex justify-between items-center
                    text-sm md:text-base
                  "
                >
                  <p className="text-gray-200">{project.location}</p>
                  <p className="font-semibold text-blue-400">{project.price}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </motion.div>
    </div>
  )
}

export default Projects
