import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { useLogin } from '../hooks/authHooks';
import { Navigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { FaAddressBook, FaUser, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'
import myBg from '../assets/loginBg.jpeg'

export default function Login() {


    const { register, formState: { errors }, handleSubmit, reset, setValue } = useForm({
        mode: "all"
    })

    const [showPassword, setShowPassword] = useState(false)


    // Get Login Auth

    // const { login, isLoggingIn } = useAuth()
    const { login, isLoggingIn } = useLogin()
    // console.log("User", user)
    const { isAuthenticated } = useAuthContext()



    if (isAuthenticated) {

        return <Navigate to={'/dashboard'} replace />
    }
    const submitLogin = (formData) => {
        login(formData)
    }

    return (
        <div className='px-6 min-h-screen relative flex bg-no-repeat bg-cover bg-center' style={{ backgroundImage: `url(${myBg})` }}>

            <div className='absolute inset-0 bg-slate-800/80 flex items-center justify-center'></div>

            <div className=' md:w-90 mx-auto flex justify-center items-center relative z-200'>
                <form className='w-full' onSubmit={handleSubmit(submitLogin)}>

                    <div className='mb-10'>
                        <h2 className="text-2xl font-bold text-center text-white">
                            Login
                        </h2>
                        <p className='text-xs text-white text-center mt-1'>Login to manage your shop inventory</p>
                    </div>


                    {/* Username */}
                    <div className="h-16 mb-4  ">
                        <div className='border border-gray-200 flex items-center px-4 rounded-full'>
                            <FaUser className='text-gray-200' />
                            <input
                                type="email"
                                name="username"
                                placeholder="Username"
                                className="w-full px-4 py-3 outline-0 text-white  focus:outline-0 text-sm bg-inherit "
                                {...register("email", {
                                    required: "Username is required"
                                })}
                            />
                        </div>
                        {errors.email && <p className='text-red-400 text-[0.6rem] mt-1 px-4'>{errors.email.message}</p>}
                    </div>

                    {/* Password */}
                    <div className="h-16 mb-2">

                        <div className='border border-gray-200 flex items-center px-4 rounded-full'>
                            <FaLock className='text-gray-200' />
                            <input
                                id='password'
                                type={showPassword ? 'text': 'password'}
                                name="password"
                                placeholder="Enter password"
                                className="w-full px-4 py-3 text-sm  rounded-lg outline-0  focus:outline-0 text-white "
                                {...register('password', {
                                    required: "Password is required"
                                })}

                            />
                             <button type='button'
                             onClick={()=>setShowPassword((p)=> !p)} className='cursor-pointer text-gray-200'>
                                {showPassword ? <FaEyeSlash />: <FaEye />} 
                            </button>
                        </div>
                        {errors.password && <p className='text-red-400 text-[0.6rem] mt-1 px-4'>{errors.password.message}</p>}
                    </div>

                    <button disabled={isLoggingIn}
                        type="submit"
                        className={`w-full bg-blue-500 text-white py-2 rounded-full hover:bg-blue-700 transition cursor-pointer ${isLoggingIn ? 'cursor-not-allowed bg-blue-700/50 hover:bg-blue-700/50' : ''}`}
                    >
                        {isLoggingIn ? "Please Wait" : "Login"}
                    </button>
                    <p className='mt-2 text-sm'>Forgot Password ?</p>

                </form>

            </div>






        </div>
    )
}
