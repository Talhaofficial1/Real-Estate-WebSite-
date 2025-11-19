import { useEffect, useState } from "react";
import { assets } from "../assets/assets";
const Navbar = () => {
  const[showmobview , setshowmobview] = useState(false);

  useEffect(()=>{
    if(showmobview){
      document.body.style.overflow ="hidden";
    }
    else{
      document.body.style.overflow ="auto";

    }
    return()=>{
            document.body.style.overflow ="auto";

    }
  },[showmobview])
  return (
    <div>
      <div
        className="container mx-auto flex justify-between items-center 
                      py-6 px-3 bg-transparent w-full">
        <img src={assets.logo} alt="Logo" />
        <ul className="flex items-center gap-14 hidden md:flex">
          <li>
            <a href="#Header" className="cursor-pointer 
            hover:text-gray-400 ">
              Home
            </a>
          </li>
          <li>
            <a href="#About" className="cursor-pointer hover:text-gray-400">
              About
            </a>
          </li>
          <li>
            <a
              href="#Projects"
              className="cursor-pointer
             hover:text-gray-400 "
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#Testimonial"
              className="cursor-pointer
             hover:text-gray-400 "
            >
              Testimonials
            </a>
          </li>
        </ul>
        <button
          className="hidden md:flex items-center justify-center
             bg-white px-8 py-2 rounded-full
             text-black hover:text-gray-400">
          Sign Up
        </button>
        <img onClick={()=> setshowmobview(true)} className="md:hidden w-7 cursor-pointer" src={assets.menu_icon} alt=""/>
      </div>
       {/* ....... Mobile View.......... */}

        <div className={`${showmobview ? 'w-full fixed' : 'w-0 h-0' } bg-white md:bg-transparent right-0 top-0 bottom-0
         overflow-hidden text-black transition-all`}>
         <div className="flex justify-end py-8 px-3">
         <img onClick={()=> setshowmobview(false)} src={assets.cross_icon} alt="" className="md:hidden
                w-7 cursor-pointer" />

         </div>

          <ul className='md:hidden flex flex-col text-center gap-3 
             h-full items-center text-lg mt-5 '>
          <a href='#Header' className="rounded-full px-3 py-2 inline-block" >Home</a>
          <a href='#About' className="rounded-full px-3 py-2 inline-block">About</a>
          <a href='#Projects' className="rounded-full px-3 py-2 inline-block" >Projects</a>
          <a href='#Testimonials' className="rounded-full px-3 py-2 inline-block" >Testimonials</a>
        </ul>
        </div>
    </div>
  );
};

export default Navbar;
