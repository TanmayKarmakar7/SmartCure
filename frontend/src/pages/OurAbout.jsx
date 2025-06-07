import React from 'react';
import { assets } from '../assets/assets';

const OurAbout = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 max-h-screen">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-5xl max-h-screen overflow-y-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-10 z-50 shadow-2xl animate-fadeInScale"
        style={{ animationDuration: '300ms', animationTimingFunction: 'ease-out' }}
        role="dialog"
        aria-modal="true"
        tabIndex="-1"
      >
        {/* Close Button */}
        <button
          className="absolute top-0 sm:top-4 right-5 text-5xl text-gray-200 hover:text-red-400 transition-colors cursor-pointer"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        {/* Header */}
        <div className="mb-5 sm:mb-10 text-center">
          <h2 className="max-sm:mt-4 text-3xl sm:text-4xl font-extrabold text-white sm:mb-2 drop-shadow-sm">Meet the Developers</h2>
          <p className="text-sm sm:text-lg text-gray-300">We’re the creators behind this project.</p>
        </div>

        {/* Developer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
          {/* Tanmay */}
          <div className="bg-white/20 backdrop-blur-xl border border-white/20 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-transform hover:-translate-y-1">
            <img
              src={assets.tanmay}
              alt="Tanmay Karmakar"
              className="w-28 h-28 rounded-full object-cover shadow-md mb-4"
            />
            <h3 className="text-2xl font-semibold text-white drop-shadow-sm">Tanmay Karmakar</h3>
            <div className="mt-2 text-sm text-gray-200 space-y-1">
              <div className="flex items-center justify-center gap-2">
                <img src={assets.email} alt="email" className="w-5" />
                <span>tanmaykarmakar746@gmail.com</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <img src={assets.phone} alt="phone" className="w-5" />
                <span>+91 8637001881</span>
              </div>
            </div>
            <div className="flex gap-5 mt-4">
              <a href="https://www.linkedin.com/in/tanmay-karmakar-a53b00239/" target="_blank" rel="noopener noreferrer">
                <div className="bg-blue-600 p-2 rounded-full hover:scale-110 transition-transform">
                  <img src={assets.linkedin} alt="LinkedIn" className="w-5 invert" />
                </div>
              </a>
              <a href="https://github.com/TanmayKarmakar7" target="_blank" rel="noopener noreferrer">
                <div className="bg-purple-700 p-2 rounded-full hover:scale-110 transition-transform">
                  <img src={assets.github} alt="GitHub" className="w-5 invert" />
                </div>
              </a>
              <a href="https://wa.me/918637001881" target="_blank" rel="noopener noreferrer">
                <div className="bg-green-500 p-2 rounded-full hover:scale-110 transition-transform">
                  <img src={assets.whatsapp} alt="WhatsApp" className="w-5 invert" />
                </div>
              </a>
            </div>
          </div>

          {/* Umesh */}
          <div className="bg-white/20 backdrop-blur-xl border border-white/20 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-transform hover:-translate-y-1">
            <img
              src={assets.umesh}
              alt="Umesh Deogharia"
              className="w-28 h-28 rounded-full object-cover shadow-md mb-4"
            />
            <h3 className="text-2xl font-semibold text-white drop-shadow-sm">Umesh Deogharia</h3>
            <div className="mt-2 text-sm text-gray-200 space-y-1">
              <div className="flex items-center justify-center gap-2">
                <img src={assets.email} alt="email" className="w-5" />
                <span>umeshdeogharia16@gmail.com</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <img src={assets.phone} alt="phone" className="w-5" />
                <span>+91 6296339500</span>
              </div>
            </div>
            <div className="flex gap-5 mt-4">
              <a href="https://www.linkedin.com/in/umesh-deogharia-452bb9233/" target="_blank" rel="noopener noreferrer">
                <div className="bg-blue-600 p-2 rounded-full hover:scale-110 transition-transform">
                  <img src={assets.linkedin} alt="LinkedIn" className="w-5 invert" />
                </div>
              </a>
              <a href="https://github.com/Umesh-Deogharia" target="_blank" rel="noopener noreferrer">
                <div className="bg-purple-700 p-2 rounded-full hover:scale-110 transition-transform">
                  <img src={assets.github} alt="GitHub" className="w-5 invert" />
                </div>
              </a>
              <a href="https://wa.me/916296339500" target="_blank" rel="noopener noreferrer">
                <div className="bg-green-500 p-2 rounded-full hover:scale-110 transition-transform">
                  <img src={assets.whatsapp} alt="WhatsApp" className="w-5 invert" />
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Custom animation */}
        <style jsx>{`
          @keyframes fadeInScale {
            0% {
              opacity: 0;
              transform: scale(0.9);
            }
            100% {
              opacity: 1;
              transform: scale(1);
            }
          }
          .animate-fadeInScale {
            animation-name: fadeInScale;
            animation-fill-mode: forwards;
          }
        `}</style>
      </div>
    </div>
  );
};

export default OurAbout;
