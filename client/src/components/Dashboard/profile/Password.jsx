import React from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { FaEye, FaEyeSlash, FaLock } from 'react-icons/fa'
import { useUserPassword } from '../../../hooks/authHooks'

export default function Password() {

  const { register, formState: { errors }, handleSubmit, watch, reset } = useForm({
    mode: 'all'
  })
  // Watch new password field to confirm correct password
  const userNewPassword = watch('newPassword')

  const [oldPassword, showOldPassword] = useState(false)
  const [newPassword, showNewPassword] = useState(false)
  const [confirmPassword, showConfirmPassword] = useState(false)


  const {updateUserPassword, isUpdatingPassword} = useUserPassword()

  const submitNewPassword = (formData) => {
    const data = {
      currentPassword: formData.oldPassword,
      newPassword: formData.newPassword
    }
    console.log(data)
    updateUserPassword(data)
    reset()

  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(submitNewPassword)}>


      {/* Old Password */}
      <div className="h-16 mb-5">
        <label className='text-sm block mb-1'>Old Password</label>
        <div className='border border-gray-300 flex items-center px-4 rounded-lg'>
          <FaLock className='text-gray-200' />
          <input
            id='password'
            type={oldPassword ? 'text' : 'password'}
            name="password"
            placeholder="Enter old  password"
            className="w-full px-4 py-3 text-sm  rounded-lg outline-0  focus:outline-0"
            {...register('oldPassword', {
              required: "Old Password is required"
            })}

          />
          <button type='button'
            onClick={() => showOldPassword((p) => !p)} className='cursor-pointer text-gray-200'>
            {oldPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        {errors.oldPassword && <p className='text-red-400 text-[0.6rem]  px-4'>{errors.oldPassword.message}</p>}
      </div>


      {/* New Password */}
      <div className="h-16 mb-5">
        <label className='text-sm block mb-1' htmlFor='newPassword'>New Password</label>
        <div className='border border-gray-300 flex items-center px-4 rounded-lg'>
          <FaLock className='text-gray-200' />
          <input
            id='newPassword'
            type={newPassword ? 'text' : 'password'}
            name="password"
            placeholder="Enter new password"
            className="w-full px-4 py-3 text-sm  rounded-lg outline-0  focus:outline-0  "
            {...register('newPassword', {
              required: "Enter new password"
            })}

          />
          <button type='button'
            onClick={() => showNewPassword((p) => !p)} className='cursor-pointer text-gray-200'>
            {newPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        {errors.newPassword && <p className='text-red-400 text-[0.6rem]  px-4'>{errors.newPassword.message}</p>}
      </div>

      {/* Confirm New Password */}
      <div className="h-16 mb-5">
        <label className='text-sm block mb-1' htmlFor='confirmPassword'>Confirm Password</label>
        <div className='border border-gray-300 flex items-center px-4 rounded-lg'>
          <FaLock className='text-gray-200' />
          <input
            id='confirmPassword'
            type={confirmPassword ? 'text' : 'password'}
            name="password"
            placeholder="Confirm password"
            className="w-full px-4 py-3 text-sm  rounded-lg outline-0  focus:outline-0  "
            {...register('confirmPassword', {
              required: "Confirm new password",
              validate: (value) => value === userNewPassword || 'Passwords do not match',
            })}

          />
          <button type='button'
            onClick={() => showConfirmPassword((p) => !p)} className='cursor-pointer text-gray-200'>
            {confirmPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        {errors.confirmPassword && <p className='text-red-400 text-[0.6rem] mt-1 px-4'>{errors.confirmPassword.message}</p>}
      </div>




      {/* Button */}
      <div className='flex justify-end'>
        <button
          type="submit"
          disabled={isUpdatingPassword}
          className=" bg-blue-500 text-white text-sm py-2 rounded-lg hover:bg-blue-700 transition p-2 mt-4 cursor-pointer"
        >
         {isUpdatingPassword ? 'Please Wait' : 'Update Password'}
        </button>
      </div>
    </form>
  )
}
