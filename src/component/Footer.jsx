import React from 'react'

const Footer = () => {
  return (
    <footer className="mt-5 bg-white text-black w-full relative overflow-hidden">

      <div className="flex flex-col items-center justify-center py-8 ">

        <div className="flex flex-col md:flex-row justify-evenly w-full gap-8 px-6">

          <div className="w-full md:w-[300px]">
            <h4 className="font-bold text-black text-lg mb-2">CREATIFLOW</h4>
            <p className="text-sm text-gray-400 mb-4">
              Let's collaborate on something bold, strategic, and unforgettable.
              Share your ideas and we'll turn them into a digital masterpiece.
            </p>
            <div className="flex gap-4 text-xl text-gray-600">
              <i className="fa-brands fa-x-twitter hover:text-black cursor-pointer"></i>
              <i className="fa-brands fa-instagram hover:text-black cursor-pointer"></i>
              <i className="fa-brands fa-threads hover:text-black cursor-pointer"></i>
            </div>
          </div>


          <div className="flex flex-col">
            <h5 className="mb-2  text-black ">Menu</h5>
            <a className="text-gray-400 no-underline hover:text-black">About Us</a>
            <a className="text-gray-400 no-underline hover:text-black">Work</a>
            <a className="text-gray-400 no-underline hover:text-black">Service</a>
            <a className="text-gray-400 no-underline hover:text-black">Contact</a>
          </div>

          <div className="flex flex-col">
            <h5 className="mb-2  text-black ">Company</h5>
            <a className="text-gray-400 no-underline hover:text-black">About Us</a>
            <a className="text-gray-400 no-underline hover:text-black">Contact Us</a>
            <a className="text-gray-400 no-underline hover:text-black">Career</a>
            <a className="text-gray-400 no-underline hover:text-black">How We Work</a>
          </div>

          <div className="flex flex-col">
            <h5 className="mb-2 text-black ">Legal</h5>
            <a className="text-gray-400 no-underline hover:text-black">Privacy Policy</a>
            <a className="text-gray-400 no-underline hover:text-black">Terms Of Use</a>
            <a className="text-gray-400 no-underline hover:text-black">Security Policy</a>
            <a className="text-gray-400 no-underline hover:text-black">Cookie Setting</a>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-12 relative">
        <h1 className="text-gray-300 font-extrabold text-[40px] sm:text-[80px] md:text-[120px] lg:text-[180px] xl:text-[240px] leading-none font-sans text-center">
          CREATIFLOW
        </h1>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full px-6">
  <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 gap-4">
    <p className="hover:text-black  text-black cursor-pointer">Privacy Policy</p>
    <p className="hover:text-black cursor-pointer text-black text-center">
      All rights reserved © CreatiFlow
    </p>
    <p className="hover:text-black font-semibold text-black cursor-pointer">Terms of Service</p>
  </div>
</div>

      </div>
    </footer>
  )
}

export default Footer
