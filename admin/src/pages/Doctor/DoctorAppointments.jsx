import React from 'react'
import { useContext } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { useEffect } from 'react'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const DoctorAppointments = () => {

  const {dToken, appointments, getAppointments, completeAppointment, cancelAppointment} = useContext(DoctorContext)
  const {calculateAge, slotDateFormat} = useContext(AppContext)

  useEffect(() => {
    if(dToken){
      getAppointments()
    }
  }, [dToken])

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>All Appointments</p>
      <div className='bg-white border border-green-300 text-sm max-h-[80vh] min-h-[50vh] overflow-y-scroll'>
        <div className='max-lg:hidden grid lg:grid-cols-[0.5fr_2fr_2.5fr_0.5fr_2.5fr_1fr_0.5fr] gap-1 py-3 px-6 border-b border-b-green-300'>
          <p>#</p>
          <p>Patient</p>
          <p className='max-lg:hidden'>Contact</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {
          appointments.reverse().map((item, index) => (
            <div key={index} className='flex flex-wrap justify-between max-sm:gap-5 max-sm:text-base sm:grid sm:grid-cols-[0.5fr_3fr_0.5fr_1fr_3fr_1fr_1fr] lg:grid-cols-[0.5fr_2fr_2.5fr_0.5fr_2.5fr_1fr_0.5fr] gap-1 items-center text-gray-500 px-6 py-3 border-b border-b-gray-200 hover:bg-green-50 transition-all duration-300'>
              <p className='max-sm:hidden'>{index + 1}</p>
              <div className='flex items-center gap-2'>
                <img src={item.userData?.image} alt="user-image" className='w-10 rounded-full' />
                <p>{item.userData?.name}</p>
              </div>
              <div>
                <p className='max-lg:hidden'>{item.userData?.email}</p>
              </div>
              <p className='max-sm:hidden'>{calculateAge(item.userData.dob)}</p>
              <p>{slotDateFormat(item.slotDate)} ~ {item.slotTime}</p>
              <p>₹{item.docData?.fees}/-</p>
              {
                item.cancelled
                ? <p className='text-sm sm:text-xs text-red-400'>Cancelled</p>
                : item.isCompleted 
                    ? <p className='text-sm sm:text-xs text-green-400'>Completed</p>
                    : <div className='max-sm:flex'>
                          <img onClick={() => cancelAppointment(item._id)} src={assets.cancel_icon} alt="cancel-icon" className='w-10 cursor-pointer  hover:scale-125 transition-all duration-300' />
                          <img onClick={() => completeAppointment(item._id)} src={assets.tick_icon} alt="accept-icon" className='w-10 cursor-pointer  hover:scale-125 transition-all duration-300' />
                      </div>
              }
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default DoctorAppointments
