import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAdminChangepassword } from '../../../hooks/authHooks'




export default function ChangePassword({userID, onClose}) {
    const { register, formState: { errors }, handleSubmit, reset, watch } = useForm({
        mode: 'all'
    })
    const [showPassword, setShowPassword] = useState(false)

    const userNewPassword = watch('newPassword')

    const {mutate, isPending} = useAdminChangepassword()

    const submitNewPassword = (formData) => {
        const {newPassword} = formData
        
       mutate({id: userID, newPassword}, {
        onSettled:()=>{
            onClose()
        }
       })
    
    }
    return (
        <form onSubmit={handleSubmit(submitNewPassword)}>
            <div className='mb-4'>
                <label className="text-sm text-slate-600">
                    Password
                </label>
                <input
                    type={`${showPassword ? 'text' : 'password'}`}
                    className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    {...register("newPassword", {
                        required: "Enter new password",
                    })}
                />
                {errors.newPassword && (
                    <p className="text-sm text-red-500 mt-1">
                        {errors.newPassword.message}
                    </p>
                )}
            </div>
            <div className='mb-4'>
                <label className="text-sm text-slate-600">
                    Confirm Password
                </label>
                <input
                    type={`${showPassword ? 'text' : 'password'}`}
                    className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    {...register("confirmPassword", {
                        required: "Confirm password",
                        validate: (value) => value === userNewPassword || 'Passwords do not match'
                    })}
                />
                {errors.confirmPassword && (
                    <p className="text-sm text-red-500 mt-1">
                        {errors.confirmPassword.message}
                    </p>
                )}
            </div>
            <div className='flex items-center gap-2'>
                <label htmlFor='check' className='text-sm'>Show Password</label>
                <input type="checkbox" className='block' id='check' onChange={() => setShowPassword((p) => !p)} />
            </div>
            {/*Buuton */}
            <div className=' flex justify-end mt-4'>
                <button disabled={isPending}
                className='bg-blue-500 cursor-pointer p-2 text-white text-sm rounded-md disabled:cursor-not-allowed disabled:opacity-50'>
                    {isPending ?  "Please Wait" : "Change Password"}
                </button>

            </div>
        </form>
    )
}