import React, { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { DoctorContext } from '../context/DoctorContext'

const Sidebar = () => {

    const {aToken} = useContext(AdminContext)
    const {dToken} = useContext(DoctorContext)

  return (
    <div className='min-h-screen bg-white border-r border-r-gray-200 shadow min-w-16 md:min-w-64 overflow-hidden'>
        {
            aToken && <ul className='text-[#515151] mt-5'>
                <NavLink to={'/admin-dashboard'} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-7 md:min-w-64 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#58C87E]' : ''}`}>
                    <img src={assets.home_icon} alt="home-icon" />
                    <p className='hidden md:block'>Dashboard</p>
                </NavLink>
                <NavLink to={'/all-appointments'} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-7 md:min-w-64 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#58C87E]' : ''}`}>
                    <img src={assets.appointment_icon} alt="home-icon" />
                    <p className='hidden md:block'>Appointments</p>
                </NavLink>
                <NavLink to={'/add-doctor'} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-7 md:min-w-64 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#58C87E]' : ''}`}>
                    <img src={assets.add_icon} alt="home-icon" />
                    <p className='hidden md:block'>Add Doctor</p>
                </NavLink>
                <NavLink to={'/doctor-list'} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-7 md:min-w-64 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#58C87E]' : ''}`}>
                    <img src={assets.people_icon} alt="home-icon" />
                    <p className='hidden md:block'>Doctors List</p>
                </NavLink>
            </ul>
        }

        {/* ------------------------------------------------------------------------------------------ */}

        {
            dToken && <ul className='text-[#515151] mt-5'>
                <NavLink to={'/doctor-dashboard'} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-7 md:min-w-64 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#58C87E]' : ''}`}>
                    <img src={assets.home_icon} alt="home-icon" />
                    <p className='hidden md:block'>Dashboard</p>
                </NavLink>
                <NavLink to={'/doctor-appointments'} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-7 md:min-w-64 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#58C87E]' : ''}`}>
                    <img src={assets.appointment_icon} alt="home-icon" />
                    <p className='hidden md:block'>Appointments</p>
                </NavLink>
                <NavLink to={'/doctor-profile'} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-7 md:min-w-64 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#58C87E]' : ''}`}>
                    <img src={assets.people_icon} alt="home-icon" />
                    <p className='hidden md:block'>Profile</p>
                </NavLink>
            </ul>
        }
    </div>
  )
}

export default Sidebar
