import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { useCurrentUser, useLogin } from '../hooks/authHooks';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
// import { useAuthContext } from '../context/AuthContext';
import { FaAddressBook, FaUser, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'
import myBg from '../assets/loginBg.jpeg'
import { toast } from 'react-toastify';

export default function Login() {
    const navigate = useNavigate()
    const location = useLocation()


    const { register, formState: { errors }, handleSubmit, reset, setValue } = useForm({
        mode: "all"
    })

    const [showPassword, setShowPassword] = useState(false)


    // Get Login Auth

    // const { login, isLoggingIn } = useAuth()
    const { login, isLoggingIn } = useLogin()
    // console.log("User", user)
    const { isAuthenticated } = useCurrentUser()



    if (isAuthenticated) {

        return <Navigate to={'/dashboard'} replace />
    }

    const submitLogin = (formData) => {
        login(formData, {
            onSuccess: (res) => {
                const myUser = res.user

                if (myUser.mustChangePassword) {
                    navigate('/change-password')
                    return
                }
                // const from = location.state?.from?.pathname || '/'
            }, 
            onError:(error)=>{
                toast.error(error.response?.data?.message)
                console.log("Login ti ni errror o")
                //error.response?.data?.message
            }
        })
    }

    return (
        <div
            className="min-h-screen bg-cover bg-center bg-no-repeat relative"
            style={{ backgroundImage: `url(${myBg})` }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-slate-800/80" />

            {/* Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-white">
                            InventoryPro
                        </h1>
                        <p className="text-slate-200 mt-2">
                            Welcome back! Sign in to continue.
                        </p>
                    </div>

                    {/* Card */}
                    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8">
                        <form
                            onSubmit={handleSubmit(submitLogin)}
                            className="space-y-5"
                        >
                            {/* Email */}
                            <div>
                                <label className="block text-white text-sm font-medium mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-white/50"
                                    {...register("email", {
                                        required: "Email is required",
                                    })}
                                />

                                {errors.email && (
                                    <p className="text-red-300 text-xs mt-1">
                                        {errors.email.message}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div className='mb-8'>
                                <label className="block text-white text-sm font-medium mb-2">
                                    Password
                                </label>

                                <input
                                    type={`${showPassword ? 'text': 'password'}`}
                                    placeholder="Enter your password"
                                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-white/50"
                                    {...register("password", {
                                        required: "Password is required",
                                    })}
                                />

                                {errors.password && (
                                    <p className="text-red-300 text-xs mt-1">
                                        {errors.password.message}
                                    </p>
                                )}
                            </div>

                            <input type="checkbox"  onChange={()=>setShowPassword(!showPassword)}/>

                          

                            {/* Button */}
                            <button
                                type="submit"
                                disabled={isLoggingIn}
                                className="w-full py-3 rounded-xl bg-blue-500 cursor-pointer text-white font-semibold hover:bg-blue-600 transition-all disabled:opacity-70"
                            >
                                {isLoggingIn ? "Signing In..." : "Sign In"}
                            </button>
                        </form>
                    </div>

                    {/* Footer */}
                    <p className="text-center text-slate-300 mt-6 text-sm">
                        © 2026 InventoryPro. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    )
}







