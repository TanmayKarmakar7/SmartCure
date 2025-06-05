//   import React from 'react'
// import { assets } from '../assets/assets'
// import { useNavigate } from 'react-router-dom'

// const Banner = () => {

//   const navigate = useNavigate()
//   return (
//     <div className='flex bg-[#58C87E] rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10'>
//       <div className='flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5'>
//         <div className='text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-white'>
//             <p>Book Appointment</p>
//             <p>With 100+ Trusted Doctors</p>
//         </div>
//         <button onClick={() => {navigate('/login'); scrollTo(0, 0)}} className='flex items-center gap-2 bg-white text-sm sm:text-base text-gray-600 px-8 py-3 rounded-full mt-6 cursor-pointer group transition-all'>
//           Create account
//           <img src={assets.arrow_icon} alt="arrow-img" className='w-3 mt-[2.5px] group-hover:translate-x-2 transition-all duration-300' />
//         </button>
//       </div>
//       <div className='hidden md:block md:w-1/2 lg:w-[370px] relative'>
//         <img src={assets.appointment_img} alt="appointment-img" className='w-full absolute bottom-0 right-0 max-w-md' />
//       </div>
//     </div>
//   )
// }

// export default Banner


import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {
  const navigate = useNavigate()

  return (
    <section className="relative bg-white rounded-2xl shadow-lg max-w-7xl mx-auto my-10 px-6 md:px-12 lg:px-20 overflow-hidden flex flex-col-reverse md:flex-row items-center justify-between gap-10">
      
      {/* Text Content */}
      <div className="flex-1 py-10 md:py-20 text-center md:text-left">
        <h2 className="text-gray-800 text-4xl md:text-[42px] font-extrabold leading-tight mb-6 max-w-xl mx-auto md:mx-0">
          Book Appointment <br /> With 100+ Trusted Doctors
        </h2>

        <button
          onClick={() => {
            navigate('/login')
            scrollTo(0, 0)
          }}
          className="inline-flex items-center gap-3 bg-[#58C87E] text-white font-semibold text-base px-10 py-3 rounded-full shadow-lg group mt-2"
        >
          Create account
          <img
            src={assets.arrow_icon}
            alt="arrow icon"
            className="w-4 h-4 mt-[2px] group-hover:translate-x-2 transition-transform duration-300"
          />
        </button>
      </div>

      {/* Image Content */}
      <div className="max-lg:hidden flex-1 w-full h-full max-h-[400px] md:max-h-none">
        <img
          src={assets.appointment_img}
          alt="Appointment"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Decorative Green Circles */}
      <div
        className="absolute -top-24 -left-24 w-72 h-72 bg-[#58C87E] rounded-full opacity-20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#58C87E] rounded-full opacity-20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
    </section>
  )
}

export default Banner
