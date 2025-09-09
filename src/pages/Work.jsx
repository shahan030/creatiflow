import React from 'react'
import Banner from '../pages/Banner'

const Work = () => {
  return (
    <div className="min-h-screen">
      <div className="mx-auto mt-6 container px-6">

        <div className="flex flex-col md:flex-row justify-between gap-6 mb-12">
          <div>
            <p className="text-gray-300">Our Work</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Crafted to make Your <br /> <span className='text-gray-400'>brand unforgettable</span>
            </h1>
          </div>

          <div>
            <p className="text-gray-300 mb-4 text-sm sm:text-base">
              From branding to web design <br /> to marketing, we delivered <br /> beyond expectations
            </p>
            <button className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-green-400 hover:bg-emerald-500 text-black font-semibold shadow transition-colors">
              Learn More <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          <div>
            <div className="bg-white rounded-2xl h-64 sm:h-72 md:h-80 rounded-t-2xl overflow-hidden shadow-lg"></div>
            <div className="mt-2 flex justify-between items-center">
              <div>
                <h6 className="text-lg font-semid">Finloop Finance App</h6>
                <p className="text-sm text-gray-400">
                  Mobile App - Finance - UI/UX design
                </p>
              </div>

              <div className="ml-4 text-gray-300 hover:text-white transition">
                <i className="fa-solid fa-arrow-up-right-from-square text-lg"></i>
              </div>
            </div>

          </div>

          <div>
            <div className="bg-white rounded-2xl h-64 sm:h-64 md:h-64 rounded-t-2xl overflow-hidden shadow-lg"></div>
            <div className="mt-2 flex justify-between items-center">
            <div>
            <h6 className="text-lg font-semibold">Finora Finance Dashboard</h6>
            <p className="text-sm text-gray-400">Dashboard - Finance - UI/UX design</p>
            </div>
            <div className="ml-4 text-gray-300 hover:text-white transition">
                <i className="fa-solid fa-arrow-up-right-from-square text-lg"></i>
              </div>
            </div>

          </div>

          <div>
            <div className="bg-white rounded-2xl h-64 sm:h-72 md:h-80 rounded-t-2xl overflow-hidden shadow-lg"></div>
            <div className="mt-2 flex justify-center items-center">
             <div>
             <h6 className="text-lg font-semibold">Finloop Finance App</h6>
             <p className="text-sm text-gray-400">Mobile App - Finance - UI/UX design</p>
             </div>
             <div className="ml-4 text-gray-300 hover:text-white transition">
                <i className="fa-solid fa-arrow-up-right-from-square text-lg"></i>
              </div>
            </div>
          </div>

        </div>
      </div>
      <Banner />
    </div>
  )
}

export default Work
