import React, { useEffect } from "react";
import { useContext } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

const DoctorDashboard = () => {
  const { dToken, dashData, setDashData, getDashData, completeAppointment, cancelAppointment } = useContext(DoctorContext);
  const { slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getDashData();
    }
  }, [dToken, dashData]);

  return (
    dashData && (
      <div className="m-5">
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-3 bg-white w-60 px-7 py-4 border-2 border-green-200 rounded cursor-pointer group">
            <img src={assets.earning_icon} alt="doctor-icon" className="w-14 group-hover:rotate-[360deg]  transition-all duration-500" />
            <div>
              <p className="text-xl font-semibold text-gray-700">
                ₹{dashData.earnings}
              </p>
              <p className="text-gray-500">Earnings</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white w-60 px-7 py-4 border-2 border-green-200 rounded cursor-pointer group">
            <img
              src={assets.appointments_icon}
              alt="appointments-icon"
              className="w-14 group-hover:rotate-[360deg]  transition-all duration-500"
            />
            <div>
              <p className="text-xl font-semibold text-gray-700">
                {dashData.appointments}
              </p>
              <p className="text-gray-500">Appointments</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white w-60 px-7 py-4 border-2 border-green-200 rounded cursor-pointer group">
            <img
              src={assets.patients_icon}
              alt="patient-icon"
              className="w-14 group-hover:rotate-[360deg]  transition-all duration-500"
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
          <div className="flex items-center gap-2.5 px-4 py-4 mt-5 sm:mt-10 rounded-t border border-green-300">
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
                  src={item.userData?.image}
                  alt="doctor-image"
                  className="w-10 rounded-full"
                />
                <div className="flex-1 text-sm">
                  <p className="text-gray-800 font-medium">
                    {item.userData?.name}
                  </p>
                  <p className="text-gray-600">
                    Booking on {slotDateFormat(item.slotDate)}
                  </p>
                </div>
                {item.cancelled ? (
                  <p className="text-sm sm:text-xs text-red-400">Cancelled</p>
                ) : item.isCompleted ? (
                  <p className="text-sm sm:text-xs text-green-400">Completed</p>
                ) : (
                  <div className="flex">
                    <img
                      onClick={() => cancelAppointment(item._id)}
                      src={assets.cancel_icon}
                      alt="cancel-icon"
                      className="w-10 cursor-pointer  hover:scale-125 transition-all duration-300"
                    />
                    <img
                      onClick={() => completeAppointment(item._id)}
                      src={assets.tick_icon}
                      alt="accept-icon"
                      className="w-10 cursor-pointer  hover:scale-125 transition-all duration-300"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  );
};

export default DoctorDashboard;
