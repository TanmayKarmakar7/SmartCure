import React, { useContext, useState } from 'react'
import {assets} from '../assets/assets.js'
import { AdminContext } from '../context/AdminContext.jsx'
import axios from 'axios'
import { toast } from 'react-toastify'
import { DoctorContext } from '../context/DoctorContext.jsx'

const Login = () => {

    const [state, setState] = useState('Admin')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [showPassword, setShowPassword] = useState(false)

    const {setAToken, backendUrl} = useContext(AdminContext)

    const {setDToken} = useContext(DoctorContext)

    const onSubmitHandler = async (event) => {
        event.preventDefault()

        try {

            if(state === 'Admin'){
                const {data} = await axios.post(backendUrl + '/api/admin/login', {email, password})
                if(data.success){
                    localStorage.setItem('aToken', data.token)
                    setAToken(data.token);
                }
                else {
                    toast.error(data.message)
                }
            }
            else {
                const {data} = await axios.post(backendUrl + '/api/doctor/login', {email, password})
                if(data.success){
                    localStorage.setItem('dToken', data.token)
                    setDToken(data.token);
                    console.log(data.token);
                    
                }
                else {
                    toast.error(data.message)
                }

            }

        } catch (error) {
            
        }
    }



  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
        <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border
        border-gray-300 rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
            <p className='text-2xl font-semibold m-auto'><span className='text-[#58C87E]'>{state}</span> Login</p>
            <div className='w-full'>
                <p>Email</p>
                <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" required className='border border-[#DADADA] rounded w-full p-2 mt-1' />
            </div>
            <div className='w-full relative'>
                <p>Password</p>
                <input onChange={(e) => setPassword(e.target.value)} value={password} type={showPassword ? "text" : "password"} required className='border border-[#DADADA] rounded w-full p-2 mt-1 text-[13px]' />
                <img src={showPassword ? assets.hide : assets.view} onClick={() => setShowPassword(!showPassword)} className='h-5 absolute bottom-2 right-3 cursor-pointer' />
            </div>
            <button className='bg-[#58C87E] text-white w-full py-2 rounded-md text-base my-[10px] cursor-pointer'>Login</button>

            {
                state === "Admin" 
                ? <p>Doctor Login?<span onClick={() => setState('Doctor')} className='text-[#58C87E] underline cursor-pointer pl-1'>Click here</span></p>
                : <p>Admin Login?<span onClick={() => setState('Admin')} className='text-[#58C87E] underline cursor-pointer pl-1'>Click here</span></p>
            }
        </div>
    </form>
  )
}

export default Login
