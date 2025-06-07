import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from 'react'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'

const Dashboard = () => {

  const {aToken, getDashData, cancelAppointment, dashData} = useContext(AdminContext)
  const {slotDateFormat} = useContext(AppContext)

  useEffect(() => {
    if(aToken){
      getDashData()  
    }
  }, [aToken, dashData])

  return (
    dashData && (
      <div className="m-5">
        <div className="flex flex-wrap gap-2 md:gap-5">
          <div className="flex items-center gap-3 bg-white px-7 py-4 w-60 border-2 border-green-200 rounded cursor-pointer group">
            <img src={assets.doctor_icon} alt="doctor-icon" className="w-14 group-hover:rotate-[360deg] transition-all duration-500" />
            <div>
              <p className="text-xl font-semibold text-gray-700">
                {dashData.doctors}
              </p>
              <p className="text-gray-500">Doctors</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white px-7 py-4 w-60 border-2 border-green-200 rounded cursor-pointer group">
            <img
              src={assets.appointments_icon}
              alt="appointments-icon"
              className="w-14 group-hover:rotate-[360deg] transition-all duration-500"
            />
            <div>
              <p className="text-xl font-semibold text-gray-700">
                {dashData.appointments}
              </p>
              <p className="text-gray-500">Appointments</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white px-7 py-4 w-60 border-2 border-green-200 rounded cursor-pointer group">
            <img
              src={assets.patients_icon}
              alt="patient-icon"
              className="w-14 group-hover:rotate-[360deg] transition-all duration-500"
            />
            <div>
              <p className="text-xl font-semibold text-gray-700">
                {dashData.patients}
              </p>
              <p className="text-gray-500">Patients</p>
            </div>
          </div>
        </div>

        <div className="bg-white">
          <div className="flex items-center gap-2.5 px-4 py-4 mt-5 md:mt-10 rounded-t border border-green-300">
            <img src={assets.list_icon} alt="list-icon" />
            <p className="font-semibold text-gray-700">Latest Booking</p>
          </div>

          <div className="pt-4 border border-t-0 border-green-300">
            {dashData.latestAppointments.map((item, index) => (
              <div
                key={index}
                className="flex items-center px-6 py-3 gap-3 hover:bg-green-100"
              >
                <img
                  src={item.docData?.image}
                  alt="doctor-image"
                  className="w-10 rounded-full"
                />
                <div className="flex-1 text-sm">
                  <p className="text-gray-800 font-medium">
                    {item.docData?.name}
                  </p>
                  <p className="text-gray-600">
                    Booking on {slotDateFormat(item.slotDate)}
                  </p>
                </div>
                {item.cancelled ? (
                  <p className="text-red-400 text-xs font-medium">Cancelled</p>
                ) : item.isCompleted ? (
                  <p className="text-green-400 text-xs font-medium">
                    Completed
                  </p>
                ) : (
                  <img
                    onClick={() => cancelAppointment(item._id)}
                    src={assets.cancel_icon}
                    alt="cancel-icon"
                    className="w-10 cursor-pointer hover:scale-125 transition-all duration-300 mt-2 ml-1"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  );
}

export default Dashboard
