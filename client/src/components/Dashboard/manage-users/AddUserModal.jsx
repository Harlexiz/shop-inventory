import React, { use, useState } from 'react'
import { useForm } from 'react-hook-form'
import { FaUser } from 'react-icons/fa'
import { useRegister } from '../../../hooks/authHooks';

import { createPortal } from 'react-dom';
import { useShopContext } from '../../../context/ShopContext';

export default function AddUserModal({ onClose }) {

     const { shops} = useShopContext()

    const [admin, setAdmin] = useState(false);
    const { register, formState: { errors }, reset, handleSubmit } = useForm({
        mode: "all"
    })


    const toggleAdmin = () => {
        setAdmin(prev => !prev);
    };



    const {mutate, isPending} = useRegister()
    const submitUserRegistration = (formData) => {
        console.log({ ...formData, admin })
        const userData = {...formData, admin}
        mutate(userData, {
            onSettled:()=>{
                onClose()
            }
        })
    }
    return createPortal (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-1000 p-5'
            onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className='bg-white rounded-2xl w-full max-w-90 shadow-2xl overflow-hidden'>

                {/* Modal Header */}
                <div className='px-6 py-5 border-b border-slate-200 flex justify-between items-start'>
                    <div className='flex items-center gap-2'>
                        <div className='  flex items-center justify-center'>
                            <FaUser className='text-2xl' />
                        </div>
                        <div>
                            <h2 className='font-medium'>Add New User</h2>
                            <p className='text-xs'>Fill in the details</p>
                        </div>
                    </div>
                    <button onClick={onClose} className='bg-slate-50 border-none rounded-lg w-8 h-8 cursor-pointer text-base text-slate-500 flex items-center justify-center'>✕</button>
                </div>


                <div className=''>
                    <form className='p-4' onSubmit={handleSubmit(submitUserRegistration)}>

                        <div className='flex gap-4 mb-4'>
                            {/*First Name */}
                            <div className=''>
                                <label htmlFor="fName" className='text-xs block mb-0.5'>First Name*</label>
                                <input type="text" placeholder='firstname' {...register('fName', {
                                    required: true
                                })} className='border rounded-sm w-full text-xs px-2 h-8 border-gray-200'
                                />
                                {errors.fName && <p className='text-[0.6rem] text-red-500'> Enter firstname</p>}
                            </div>

                            {/*First Name */}
                            <div className=''>
                                <label htmlFor="lName" className='text-xs block mb-0.5'>Last Name*</label>
                                <input type="text" placeholder='lastname' {...register('lName', {
                                    required: true
                                })} className='border rounded-sm w-full text-xs px-2 h-8 border-gray-200'
                                />
                                {errors.lName && <p className='text-[0.6rem] text-red-500'>Enter lastname</p>}
                            </div>
                        </div>


                        <div className='flex gap-4 mb-4 items-center'>
                            {/*Email */}
                            <div className='mb-4'>
                                <label htmlFor="email" className='text-xs block mb-0.5'>Email*</label>
                                <input type="text" placeholder='lastname' {...register('email', {
                                    required: true
                                })} className='border border-gray-200 rounded-sm w-full text-xs px-2 h-8'
                                />
                                {errors.email && <p className='text-[0.6rem] text-red-500'>Enter email</p>}
                            </div>
                            {/*Select SHop */}
                            <div className=' '>
                                <select className='text-xs w-full outline-0 border px-2 rounded-sm h-7' {...register('shop', {
                                    
                                })}>
                                    <option value="">Select shop</option>
                                  {shops?.allShops.map((eachShop)=>(
                                    <option key={eachShop._id} value={eachShop._id}>{eachShop.name}</option>
                                  ))}
                                  
                                </select>
                            </div>


                        </div>

                        {/*Password */}
                        <div className='mb-4'>
                            <label htmlFor="password" className='text-xs block mb-0.5'>Password*</label>
                            <input type="password" placeholder='password' {...register('password', {
                                required: true
                            })} className='border rounded-sm w-full text-xs px-2 h-8 border-gray-200'
                            />
                            {errors.password && <p className='text-[0.6rem] text-red-500'>Password required</p>}
                        </div>

                        <div>

                        </div>


                        {/*Admin Toggle */}
                        <div className='flex items-center mb-4'>
                            {/* Label */}
                            <p className="text-xs font-medium text-gray-700 mr-2">
                                Admin
                            </p>
                            <div
                                onClick={toggleAdmin}
                                className={`w-14 h-7 cursor-pointer flex items-center rounded-full p-1 transition duration-300 ${admin ? "bg-blue-500" : "bg-gray-300"
                                    }`}

                            >
                                <div
                                    className={`bg-white w-5 h-5 rounded-full shadow-md transform transition duration-300 ${admin ? "translate-x-7" : "translate-x-0"
                                        }`}
                                />
                            </div>
                        </div>

                        {/*Submit buttton */}
                        <div className=' flex justify-end mt-2 gap-1'>
                            <button className='px-2 py-1.5 border rounded-sm text-sm border-gray-100'>Cancel</button>
                            <button disabled={isPending}
                                className={`px-2 py-1.5 text-sm text-white bg-blue-500 rounded-sm hover:bg-blue-600 transition duration-300 ease-in cursor-pointer ${isPending ? 'cursor-not-allowed bg-blue-500/25' : ''}`}>
                                {isPending ? 'Registering...' : 'Create User'}
                            </button>

                        </div>


                    </form>


                </div>
            </div>
        </div> , document.body
    )

}
