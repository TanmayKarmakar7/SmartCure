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
