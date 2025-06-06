import React from 'react'
import { useContext } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const DoctorProfile = () => {

  const {dToken, profileData, setProfileData, getProfileData, backendUrl} = useContext(DoctorContext)

  const [isEdit, setIsEdit] = useState(false)

  const updateProfile = async () => {
    try {
      
      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        available: profileData.available
      }

      const {data} = await axios.post(backendUrl + '/api/doctor/update-profile', updateData, {headers: {dToken}})

      if(data.success){
        toast.success(data.message)
        setIsEdit(false)
        getProfileData()
      }
      else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
      console.log(error);
    }
  }

  useEffect(() => {
    if(dToken){
      getProfileData()
    }
  }, [dToken])

  return profileData && (
    <div>
      <div className='flex max-lg:flex-col gap-4 m-5'>
        {/* Doctor image */}
        <div>
          <img src={profileData.image} alt="Doctor-image" className='bg-[#58C87E] w-full sm:max-w-64 rounded-lg' />
        </div>
        {/* Doctor information */}
        <div className='flex-1 border border-stone-100 rounded-lg bg-white p-8 py-7'>
          <p className='flex items-center gap-2 text-xl sm:text-3xl font-medium text-gray-800'>{profileData.name}</p>
          <div className='flex items-center gap-2 mt-1 text-gray-600 max-sm:text-sm'>
            <p>{profileData.degree} ~ {profileData.speciality}</p>
            <button className='py-0.5 px-2 text-xs rounded-full border border-gray-300'>{profileData.experience}</button>
          </div>

          {/* Doctor about */}
          <div>
            <p className='flex items-center gap-1 font-medium text-neutral-700 mt-3'>About: </p>
            <p className='text-sm text-gray-600 max-w-[750px] mt-1'>{profileData.about}</p>
          </div>

          <p className='font-medium text-neutral-700 mt-4'>Appointment Fees: <span className='text-sm text-gray-600 '>₹ {isEdit ? <input type="number" onChange={(e) => setProfileData(prev => ({...prev, fees: e.target.value}))} value={profileData.fees} /> : profileData.fees}</span></p>

          <div className='flex gap-2 py-2'>
            <p className='font-medium text-neutral-700'>Address: </p>
            <p className='text-sm text-gray-600'>
              {isEdit ? <input type="text" onChange={(e) => setProfileData(prev => ({...prev, address: {...prev.address, line1: e.target.value}}))} value={profileData.address.line1} /> : profileData.address.line1}
              <br />
              {isEdit ? <input type="text" onChange={(e) => setProfileData(prev => ({...prev, address: {...prev.address, line2: e.target.value}}))} value={profileData.address.line2} /> : profileData.address.line2}
            </p>
          </div>

          <div className='flex gap-1 pt-2'>
            <input onChange={() => isEdit && setProfileData(prev => ({...prev, available: !prev.available}))} checked={profileData.available} type="checkbox" name="available" id="available" className='mt-[5.5px] accent-green-600 w-[14px] h-[14px]' />
            <label htmlFor="available" className='font-medium text-neutral-700 cursor-pointer'>Available</label>
          </div>

          {
            isEdit 
            ? <button onClick={updateProfile} className='px-4 py-1 border border-[#58C87E] text-sm rounded-full mt-5 cursor-pointer  hover:bg-[#58C87E] hover:text-white transition-all duration-300'>Save</button>
            : <button onClick={() => setIsEdit(true)} className='px-4 py-1 border border-[#58C87E] text-sm rounded-full mt-5 cursor-pointer  hover:bg-[#58C87E] hover:text-white transition-all duration-300'>Edit</button>
          }
        </div>
      </div>
    </div>
  )
}

export default DoctorProfile
