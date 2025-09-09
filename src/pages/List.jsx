import React, { useEffect, useRef } from 'react'
import box from '../assets/box.png'
import Work from '../pages/Work'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'


gsap.registerPlugin(ScrollTrigger)

const List = () => {
  const countRef = useRef(null)
  useEffect(()=>{
    let obj = {val :0 };

    gsap.to(obj,{
      val:75 ,
      duration:1,
      ease: "power1.out",
    scrollTrigger: {
      trigger: countRef.current,
      start: "top 80%", 
      toggleActions: "play none none none",
    },
    onUpdate: () => {
      if (countRef.current) {
        countRef.current.textContent = Math.floor(obj.val);
      }
    },

    })

  
},[])
  return (
  <div>
      <div className="mt-6 container mx-auto px-4">
        
        <div className='flex flex-col md:flex-row md:items-center md:justify-between p-6 gap-4'>
        <p className="text-gray-600 font-semibold">01</p>
            <div className="flex flex-wrap gap-4 text-gray-500 ">
              <span>FINACE</span>
              <span>UI/UX</span>
              <span>DESIGN</span>
            </div>
        </div>

      <div className=" mt-3 relative overflow-hidden rounded-3xl border border-black/10 bg-white/90 backdrop-blur-sm ">
        <div className="pointer-events-none absolute -right-10 top-0 h-full w-[55%] opacity-10">
          <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
            <path d="M5 280C120 120 220 330 395 30" stroke="#111827" strokeWidth="30" strokeLinecap="round" />
          </svg>
        </div>

        <div className="p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-gray-600 font-semibold">02</p>
            <div className="flex flex-wrap gap-4 text-gray-500 ">
              <span>UI/UX</span>
              <span>PRODUCT DESIGN</span>
              <span>MOBILE APP</span>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[22rem] aspect-[4/3]">
                <div className="absolute inset-0 -rotate-6 rounded-xl " />
                <img src={box} alt="Groceria App" className="relative z-10 h-full w-full rounded-xl object-cover" />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl font-semibold text-black">Groceria App</h2>

              <div className="mt-4 flex items-center gap-4">
                <p ref={countRef} className="text-black text-5xl sm:text-6xl  font-bold leading-none">+75%</p>
                <p className="text-gray-500 text-base sm:text-lg"> Monthly active users</p>
              </div>

              <div className="mt-5">
                <p className="text-gray-500 max-w-3xl">
                  CreatiFlow designed a smooth and intuitive grocery shopping experience for Groceria — including real-time cart syncing, smart search, and one-tap reorder. The clean UI and frictionless checkout flow led to significant user growth and increased daily sessions.
                </p>

                <div className="mt-6 flex justify-end">
                  <button className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-green-400 hover:bg-emerald-500 text-black font-semibold shadow transition-colors">
                    Learn More <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='flex flex-col md:flex-row md:items-center md:justify-between p-6 gap-4'>
        <p className="text-gray-600 font-semibold">03</p>
            <div className="flex flex-wrap gap-4 text-gray-500 ">
              <span>ILLUSTRATIONS </span>
              <span>BRANDING</span>
            </div>
        </div>
        <hr className="border-t-2 border-gray-400 w-full" />

        <div className='  flex flex-col md:flex-row md:items-center md:justify-between p-6 gap-4'>
        <p className="text-gray-600 font-semibold">03</p>
            <div className="flex flex-wrap gap-4 text-gray-500 ">
              <span>UX/UI</span>
              <span>E-COMMERCE </span>
              <span>PRODUCT STRATEGY</span>
            </div>
        </div>
    </div>
    <Work/>
  </div>
  )
}

export default List
