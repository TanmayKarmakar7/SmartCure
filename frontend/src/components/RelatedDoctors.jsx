import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = ({docId, speciality}) => {

    const {doctors} = useContext(AppContext)
    
    const navigate = useNavigate()

    const [relDoc, setRelDoc] = useState([])

    useEffect(() => {
        if(doctors.length > 0 && speciality){
            const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id != docId)

            setRelDoc(doctorsData)
        }
    }, [doctors, speciality, docId])

  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
      <h1 className='text-3xl font-medium'>Related Doctors</h1>
      <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list of trusted doctors.</p>
      <div className='w-full grid grid-cols-[repeat(auto-fill,_minmax(200px,_1fr))] gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
        {relDoc.slice(0, 5).map((item, index) => (
            <div onClick={() => {navigate(`/appointment/${item._id}`); scrollTo(0, 0)}} key={index} className='border border-green-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 sm:min-h-[330px]'>
                <img src={item.image} alt="top-doctors" className='bg-green-50 sm:h-[70%] w-full' />
                <div className='p-4'>
                    <div className={`flex items-center gap-2 mb-1 text-sm text-center ${item.available ? 'text-green-500' : 'text-gray-600'}`}>
                        <p className={`w-2 h-2 mt-[1px] ${item.available ? 'bg-green-500' : 'bg-gray-500  '} rounded-full`}></p>
                        <p>{item.available ? 'Available' : 'Not Available'}</p>
                    </div>
                    <p className='text-gray-900 text-[16px] font-medium'>{item.name}</p>
                    <p className='text-gray-600 text-[13px]'>{item.speciality}</p>
                </div>
            </div>
        ))}
      </div>
      <button onClick={() => {navigate('/doctors'); scrollTo(0, 0)}} className='bg-green-100 text-gray-600 px-12 py-2 rounded-full mt-10 cursor-pointer'>more</button>
    </div>
  )
}

export default RelatedDoctors
