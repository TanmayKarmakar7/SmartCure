import React, { useState } from 'react';
import { assets } from '../assets/assets';
import OurAbout from './OurAbout';

const Contact = () => {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <div>
      <div>
        <div className='text-center text-2xl pt-10 text-gray-500'>
          <p>CONTACT <span className='text-gray-700 font-medium'>US</span></p>
        </div>

        <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
          <img src={assets.contact_image} alt="contact-img" className='w-full md:max-w-[360px] rounded' />
          <div className='flex flex-col justify-center items-start gap-6'>
            <div className='flex flex-col gap-1'>
              <p className='font-semibold text-lg text-gray-600'>OUR COLLEGE</p>
              <p className='text-gray-500'>Raghunathpur College</p>
            </div>
            <div className='flex flex-col gap-1'>
              <p className='font-semibold text-lg text-gray-600'>OUR UNIVERSITY</p>
              <p className='text-gray-500'>SKBU University</p>
            </div>
            <div className='flex flex-col gap-1'>
              <p className='font-semibold text-lg text-gray-600'>OUR DEPARTMENT</p>
              <p className='text-gray-500'>BCA (2022 - 2025)</p>
            </div>
            <div className='flex flex-col gap-1'>
              <p className='font-semibold text-lg text-gray-600'>OUR EMAILS:</p>
              <p className='text-gray-500'>tanmaykarmakar746@gmail.com<br />umeshdeogharia16@gmail.com</p>
            </div>
            <button
              className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-300 cursor-pointer'
              onClick={() => setShowAbout(true)}
            >
              Let's Connect
            </button>
          </div>
        </div>
      </div>

      {/* Show popup conditionally */}
      {showAbout && <OurAbout onClose={() => setShowAbout(false)} />}
    </div>
  );
};

export default Contact;
