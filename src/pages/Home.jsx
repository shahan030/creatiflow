import React, { useEffect, useRef } from "react";
import homeimg from "../assets/homeim.png";
import Aa from "../assets/Aa.png";
import agen from "../assets/agenics.png";
import fullstack from "../assets/fullstack.png";
import About from "./About";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import Silder from "../pages/Silder";

gsap.registerPlugin(SplitText);

const Home = () => {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;

    
    const split = new SplitText(textRef.current, { type: "words, chars" });

   
    gsap.from(split.chars, {
      duration: 5,
      y: 70,
      autoAlpha: 0,
      stagger: 0.05,
      ease: "power3.out",
    });

   
    return () => split.revert();
  }, []);

  return (
    <div>
      <div className="relative w-full h-screen">
        <img
          src={homeimg}
          alt="home background"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

        <div className="absolute top-0 left-0 w-full">
          <div className="flex items-center px-4 sm:px-6 py-3 sm:py-4 text-white">
            <h5 className="text-lg sm:text-xl md:text-2xl font-bold flex-1">
              CREATIFLOW
            </h5>

            <div className="flex-1 flex justify-center">
              <div className="bg-white/20 p-2 sm:p-3 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-bars text-xl sm:text-2xl cursor-pointer "></i>
              </div>
            </div>

            <h4 className="text-sm sm:text-base md:text-base flex-1 text-right">
              Contact
            </h4>
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="relative">
            <h1
              ref={textRef}
              className="w-full text-white font-extrabold font-sans text-center
                text-[60px] sm:text-[100px] md:text-[140px] lg:text-[200px] xl:text-[280px] leading-[1]"
            >
              Creatiflow
            </h1>

            <div className="hidden md:block">
              <img
                src={fullstack}
                alt="fullstack"
                className="absolute bottom-0 left-10 w-24 md:w-28 lg:w-32"
              />
            </div>

            <div className="hidden md:block">
              <img
                src={Aa}
                alt="Aa"
                className="absolute top-10 left-1/2 -translate-x-1/2 w-16 md:w-20 lg:w-24"
              />
            </div>

            <div className="hidden md:block">
              <img
                src={agen}
                alt="Agencies"
                className="absolute bottom-6 right-10 w-28 md:w-32 lg:w-36"
              />
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full px-6 flex justify-between items-center">
          <p className="text-white text-base sm:text-lg md:text-xl">
            From bold branding to immersive <br /> design experiences, we
            craft <br /> what connects.
          </p>
          <i className="fa-solid fa-computer-mouse text-white sm:text-lg md:text-3xl rounded bg-transparent"></i>
          
        </div>
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-full px-6 flex flex-col">
            <Silder/>
        </div>
      </div>
      
      <About />
    </div>
  );
};

export default Home;
