import React, { useEffect, useRef } from 'react'
import List from './List'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import "aos/dist/aos.css";

gsap.registerPlugin(SplitText,ScrollTrigger)

const About = () => {
  const textRef = useRef(null)
  const countRef = useRef(null)
  useEffect(()=>{
      let obj = {val :0 };

      gsap.to(obj,{
        val:15 ,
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

    const split = new SplitText(textRef.current,{type:"words ,chars "})
    gsap.from(split.chars, {
      duration: 2,
      y: 100,
      autoAlpha: 0,
      stagger: 0.05,
      ease: "power3.out",
    });
    return () => split.revert();
  },[])
  return (
    <div>
      <div className="mt-12 container mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
          <p className="text-sm sm:text-2xl md:text-3xl lg:text-sm font-bold ">
            ABOUT US
          </p>

          <h1 ref={textRef} className="text-lg sm:text-xl md:text-2xl lg:text-5xl text-white leading-relaxed">
            CreatiFlow is a creative digital agency built for bold thinkers, disruptive startups, and modern brands. With a team of <span className='text-gray-400'>visionaries, designers, and tech savvy storytellers, we don't just deliver — we   elevate.</span> 
          
          </h1>
        </div>


        <div className="grid grid-cols-1 mt-10">
          <h1 ref={countRef} className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white">
            
          </h1>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 mt-10 items-center">
          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-300">
            Professional teams to <br /> empower ideas through <br /> high-impact
            design and <br /> growth-focused strategy.
          </p>

          <div className="flex md:justify-start">
            <button className="w-full md:w-auto px-6 py-3 bg-green-500 hover:bg-green-600 text-black font-semibold rounded-2xl shadow-lg transition-all duration-300">
              Learn More <i className="fa-solid fa-arrow-right ml-2"></i>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 items-center">

          <div className="flex flex-wrap gap-3">
            <span className="bg-white px-4 py-2 rounded-2xl text-black font-medium shadow">
              UI/UX
            </span>
            <span className="bg-white px-4 py-2 rounded-2xl text-black font-medium shadow">
              Branding
            </span>

          </div>
          <div className="flex md:justify-end mt-8">
            <div  className="w-full md:w-[500px] bg-gray-400 rounded-2xl shadow-lg p-6 md:p-8 ">

              <p className="text-white text-xl sm:text-2xl font-bold mb-2">
                Innovate. Create. Elevate
              </p>


              <h2 className="text-white text-base sm:text-lg md:text-xl mb-6">
                Ignite Your Vision. Elevate Your Brand.
              </h2>


              <div className="flex md:justify-end">
                <button className="w-full md:w-auto px-6 py-3 bg-white text-black font-semibold rounded-2xl shadow-lg hover:bg-gray-400 transition-all duration-300">
                  Learn More <i className="fa-solid fa-arrow-right ml-2"></i>
                </button>
              </div>
            </div>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 items-center px-4 md:px-8">

          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <div className="flex flex-row flex-wrap items-center bg-gray-600 p-3 rounded-xl w-full md:w-auto">

              <div className="flex flex-col ms-3 items-center md:items-start">
                <h3 className="text-white text-center text-xl md:text-2xl">10k+</h3>
                <p className="text-gray-200">Engagement</p>
              </div>

              <div className="flex flex-col ms-3 items-center md:items-start">
                <h3 className="text-white text-center text-xl md:text-2xl">500+</h3>
                <p className="text-gray-200">Success Project</p>
              </div>

              <div className="flex flex-col ms-3 items-center md:items-start">
                <h3 className="text-white text-center text-xl md:text-2xl">50+</h3>
                <p className="text-gray-200">Brands</p>
              </div>
            </div>
          </div>

          <div className="flex md:justify-end mt-8 md:mt-0">
            <div className="w-full md:w-[500px] rounded-2xl shadow-lg p-6 md:p-8 ">
              <div className="flex items-center gap-4">
                <div className="bg-white p-4 rounded">
                  <i className="fa-solid fa-square-up-right text-black text-3xl"></i>
                </div>
                <div>
                  <p className="text-white text-2xl">Sharpened by your vision</p>
                  <p className="text-gray-300 mt-2">
                    Identify the key barriers that prevent your brand from reaching its full potential
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
      <hr className="border-t-2 border-gray-400 w-full" />
      <List />
    </div>


  )
}

export default About
