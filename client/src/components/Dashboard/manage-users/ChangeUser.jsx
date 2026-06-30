import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAdminUpdateUser } from '../../../hooks/authHooks'


export default function ChangeUser({ user, shops, onClose }) {
  
    const { register, formState: { errors }, handleSubmit, reset } = useForm({
        defaultValues: {
            fullName: user?.name,
            email: user?.email,
            shop: user?.role === 'user' && user?.shop._id

        }
    })

    const [admin, setAdmin] = useState(user?.role === 'admin')


    const toggleAdmin = () => {
        setAdmin((p) => !p)
    }

    const {mutate, isPending} = useAdminUpdateUser()

    const updateUser = (formData) => {
        const body = {
            name: formData.fullName,
            email: formData.email,
            isAdmin: admin,
             ...(!admin && { shop: formData.shop })
        }
        
        mutate({id: user?._id, userData: body}, {
            onSettled: ()=>{
                onClose()
            }
        })
    }


    return (
        <form onSubmit={handleSubmit(updateUser)}>
            {/* Grid Fields */}

            <div className='mb-4'>
                <label className="text-sm text-slate-600">
                    Full Name
                </label>
                <input
                    type="text"
                    className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    {...register("fullName", {
                        required: "Full name is required",
                    })}
                />
                {errors.firstName && (
                    <p className="text-sm text-red-500 mt-1">
                        {errors.firstName.message}
                    </p>
                )}
            </div>


            {/* Email */}
            <div className="mb-4">
                <label className="text-sm text-slate-600">
                    Email
                </label>
                <input
                    type="email"
                    className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    {...register("email", {
                        required: "Email is required",
                    })}
                />
                {errors.email && (
                    <p className="text-sm text-red-500 mt-1">
                        {errors.email.message}
                    </p>
                )}
            </div>

            {/* Shop */}
            <div>
                <label className="text-sm text-slate-600">
                    Shop
                </label>
                <select
                    disabled={admin}
                    className="w-full mt-1 px-4 py-2 text-sm border rounded-xl bg-white focus:ring-2 focus:ring-blue-500 outline-none disabled:cursor-not-allowed"
                    {...register("shop", {
                        required: !admin ? "Shop is required" : false,
                    })}
                >
                    <option value="">Select Shop</option>
                    {shops.map((eachShop) => (
                        <option value={eachShop._id} key={eachShop._id}>{eachShop.name}</option>

                    ))}
                </select>
                {errors.shop && (
                    <p className="text-sm text-red-500 mt-1">
                        {errors.shop.message}
                    </p>
                )}
            </div>


            {/*Admin Toggle */}
            <div className='flex items-center mb-4 mt-6'>
                {/* Label */}
                <p className="text-sm text-slate-600 mr-2">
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

            <div className=' flex justify-end'>
                <button disabled={isPending}
                className='bg-blue-500 p-2 text-white text-sm rounded-md disabled:cursor-not-allowed disabled:opacity-50'>
                    {isPending ? 'Saving...' : "Save Changes"}
                </button>

            </div>

        </form>
    )
}