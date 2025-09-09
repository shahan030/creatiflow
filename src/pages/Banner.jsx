import React from "react";
import homeimg from "../assets/homeim.png";
import banner1 from "../assets/bannerer (1).png";
import banner2 from "../assets/bannerer (2).png";
import gsap from "gsap";


const Banner = () => {
  return (
    <div>
      <div className="container mx-auto mt-6 px-4">
        <div className="relative flex justify-center w-full">

          <img
            src={homeimg}
            className="w-full rounded-2xl p-2 object-cover"
            alt="banner"
          />


          <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-gradient-to-t from-black via-black/40 to-transparent px-3">
            <div className="relative inline-block">

              <h1
                className="text-white font-bold leading-tight 
                text-2xl sm:text-2xl md:text-5xl lg:text-7xl xl:text-8xl"
              >
                Ready to kick off <br /> a project?
              </h1>

              <img
                className="hidden md:block absolute -top-15 -left-6 w-26 lg:w-12 xl:w-40"
                src={banner1}
                alt="decor left"
              />
              <img
                className="hidden md:block absolute -top-15 -right-6 w-16 lg:w-20 xl:w-40"
                src={banner2}
                alt="decor right"
              />
            </div>

            <button className="w-full sm:w-auto mt-6 px-6 py-3 bg-green-500 hover:bg-green-600 text-black font-semibold rounded-2xl shadow-lg transition-all duration-300">
              Get in Touch <i className="fa-solid fa-arrow-right ml-2"></i>
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center mt-4 px-2">
        <h1
          className="text-white font-extrabold text-center leading-[1] 
          text-[28px] sm:text-[50px] md:text-[80px] lg:text-[120px] xl:text-[180px] 
          break-words"
        >
          hello@creatiflow.in
        </h1>
      </div>
    </div>
  );
};

export default Banner;
