import React from 'react'
import { assets } from '../assets/assets'


function Header() {
  return (
    <div
      className='flex flex-col md:flex-row flex-wrap rounded-lg px-6 md:px-10 lg:px-20 bg-cover bg-center bg-no-repeat overflow-hidden'
      style={{ backgroundImage: `url(${assets.background})` }}
    >

      {/* ----------- left side ----------- */}
      <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw]'>

        <p className='text-xl md:text-4xl lg:text-3xl text-[#000307] font-semibold leading-tight pl-6'>
          Book Your Appointment Today
          with Doctors You Can Trust, Female Specialists Who Care
        </p>

        <div className='flex flex-col md:flex-row items-center gap-3 text-[#ffffff] text-[20px] font-bold'>
          

          <p className='pl-6'>
            Explore our network of trusted doctors and
            <br className='hidden sm:block' />
            book your appointment without the stress.
          </p>
        </div>

       

      </div>

      {/* ----------- right side ----------- */}
     
       <div className='md:w-1/2 flex flex-col items-center justify-center gap-4 py-10 m-auto md:py-[10vw]'>
         <a
          href='#speciality'
          className='flex items-center gap-2 bg-[#000b76] px-8 py-6 rounded-full text-gray-100 text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300'
        >
          <b>Book appointment</b>
          <img
            className='w-3'
            src={assets.arrow_icon}
            alt=''
          />
        </a>
       </div>
      

    </div>
  )
}

export default Header
