// import React from 'react'
// import { assets } from '../assets/assets'

// const Header = () => {
//   return (
//     <div className='flex flex-col md:flex-row flex-wrap bg-[#58C87E] rounded-lg px-6 md:px-10
//      lg:px-20'>
//         {/* left side */}
//       <div className='md:w-1/2 flex flex-col items-start justify-center gap-7 py-10 m-auto md:py-[10vw] md:mb-[-30px]'>
//         <p className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>Book Appointment <br /> With Trusted Doctors</p>
//         <div className='flex flex-col md:flex-row items-center gap-3 text-white text-sm'>
//             <img src={assets.group_profiles} alt="group-profile" className='w-28' />
//             <p>Simply browse through our extensive list of trusted doctors,
//             <br className='hidden sm:block' /> schedule your appointment hassle-free.</p>
//         </div>
//             <a href="#speciality" className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 font-medium group'>
//                 Book appointment
//                 <img src={assets.arrow_icon} alt="arrow-img" className='w-3 mt-[2.5px] group-hover:translate-x-2 transition-all duration-300' />
//             </a>
//       </div>

//       {/* right side */}
//       <div className='md:w-1/2 relative'>
//         <img src={assets.header_img} alt="header-img" className='w-full md:absolute bottom-0 h-auto rounded-lg' />
//       </div>
//     </div>
//   )
// }

// export default Header


import React from 'react';
import { assets } from '../assets/assets';

const Header = () => {
  const { group_profiles, arrow_icon, header_img } = assets;

  return (
    <header className="bg-white px-6 md:px-12 lg:px-20 py-20 flex flex-col md:flex-row-reverse items-center justify-between gap-10 relative overflow-hidden shadow-lg rounded-xl">
      
      {/* Decorative: Blob Behind Image */}
      <div className="absolute top-[-60px] right-[-80px] w-[300px] h-[300px] bg-[#58C87E] opacity-20 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[250px] h-[250px] bg-[#46B26E] opacity-10 rounded-full blur-2xl z-0" />

      {/* Decorative: Floating Circles */}
      <div className="absolute top-10 right-[12%] w-6 h-6 bg-[#58C87E] rounded-full opacity-30 animate-pulse z-0"></div>
      <div className="absolute bottom-20 left-[30%] w-3 h-3 bg-[#46B26E] rounded-full opacity-40 animate-bounce z-0"></div>

      {/* Left: Text */}
      <div className="md:w-1/2 flex flex-col items-start gap-6 z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Your Health. <br /> One Click Away.
        </h1>

        <p className="text-gray-600 text-base md:text-lg max-w-md">
          Book appointments with trusted doctors near you — fast, simple, and reliable.
        </p>

        <div className="flex items-center gap-3">
          <img src={group_profiles} alt="Trusted doctors" className="w-24" />
          <span className="text-sm text-gray-500">Over 10,000 verified professionals</span>
        </div>

        <a
          href="#speciality"
          className="mt-4 inline-flex items-center gap-2 bg-[#58C87E] text-white px-10 py-3 rounded-full font-medium transition-all group"
        >
          Book Appointment
          <img src={arrow_icon} alt="arrow" className="w-4 h-4 mt-[2px] group-hover:translate-x-2 transition-transform duration-300" />
        </a>
      </div>

      {/* Right: Image */}
      <div className="md:w-1/2 relative z-10">
        <img
          src={header_img}
          alt="Doctor consultation"
          className="w-full max-w-md mx-auto md:mx-0 relative z-10 border-b-4 border-b-green-300 opacity-85"
        />

        {/* Optional decorative icons (example with Tailwind emoji as placeholders) */}
        <div className="absolute top-[-20px] left-[-20px] text-2xl z-0 opacity-30">💉</div>
        <div className="absolute bottom-[15px] lg:bottom-[-20px] right-[-20px] text-2xl z-0 opacity-30">🩺</div>
      </div>
    </header>
  );
};

export default Header;
