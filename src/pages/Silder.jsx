import React from 'react'
import Marquee from 'react-fast-marquee'


const Silder = () => {
  return (
    <div>
        <Marquee gradient={false} mt-2 speed={50}>
        <div className='flex justify-start items-center'>
            <div className='text-white fllex '>
          
                <h5 className='ms-3'>  <i class="fa-solid fa-globe"></i> Global Bank</h5>
            </div>
            <div className='text-white fllex '>
          
                <h5 className='ms-3'> <i class="fa-solid fa-cube"></i> LightBox</h5>
            </div>
            <div className='text-white fllex '>
          
                <h5 className='ms-3'> <i class="fa-solid fa-spinner"></i>     LightBox</h5>
            </div>
            <div className='text-white fllex '>
          
          <h5 className='ms-3'> <i class="fa-brands fa-square-web-awesome"></i> Spherula</h5>
      </div>
      <div className='text-white fllex '>
          
                <h5 className='ms-3'>  <i class="fa-brands fa-pied-piper-hat"></i> Nietzache</h5>
            </div>
        </div>
    </Marquee>
    </div>
  )
}

export default Silder