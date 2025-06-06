import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from 'react'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const AllAppointments = () => {

  const {aToken, appointments, getAllAppointments, cancelAppointment} = useContext(AdminContext)
  const {calculateAge, slotDateFormat} = useContext(AppContext)

  useEffect(() => {
    if(aToken){
      getAllAppointments()
    }
  }, [aToken])

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>All Appointments</p>

      <div className='bg-white border border-green-300 rounded text-sm min-h-[60vh] max-h-[80vh] overflow-y-scroll'>
        <div className='hidden sm:grid sm:grid-cols-3 lg:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_2fr] grid-flow-col py-3 px-6 border-b border-green-300'>
          <p className='sm:hidden lg:block'>#</p>
          <p>Patient</p>
          <p className='sm:hidden lg:block'>Age</p>
          <p className='sm:hidden lg:block'>Date & Time</p>
          <p>Doctor</p>
          <div className='flex justify-between items-center gap-2'>
            <p>Fees</p>
            <p>Actions</p>
          </div>
        </div>

        {appointments.map((item, index) => (
          <div key={index} className='flex flex-col max-sm:gap-3 sm:grid sm:grid-cols-3 lg:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_2fr] sm:items-center text-gray-500 py-3 px-6 border-b border-b-gray-200 hover:bg-green-50 transition-all duration-300'>
            <p className='max-lg:hidden'>{index + 1}</p>
            <div className='flex items-center gap-2'>
              <img src={item.userData?.image} alt="user-img" className='w-10 rounded-full' />
              <p>{item.userData?.name}</p>
            </div>
            <p className='max-lg:hidden'>{calculateAge(item.userData?.dob)}</p>
            <p className='max-lg:hidden'>{slotDateFormat(item.slotDate)} ~ {item.slotTime}</p>
            <div className='flex items-center gap-2 sm:mr-3 lg:mr-0'>
              <img src={item.docData?.image} alt="user-img" className='w-10 rounded-full bg-gray-200' />
              <p>{item.docData?.name}</p>
            </div>
            <div className='flex justify-between items-center gap-2'>
              <p>₹{item.docData?.fees}/-</p>
              {
                item.cancelled 
                ? <p className='text-red-400 text-xs font-medium'>Cancelled</p>  
                : item.isCompleted 
                  ? <p className='text-green-400 text-xs font-medium'>Completed</p>
                  : <img onClick={() => cancelAppointment(item._id)} src={assets.cancel_icon} alt="cancel-icon" className='w-10 cursor-pointer hover:scale-125 transition-all duration-300 mt-2 ml-1' />
              }
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllAppointments
