import React from 'react'
import { useForm } from 'react-hook-form'
import { useUpdateUser } from '../../../hooks/authHooks.js'




export default function PersonalInfo({name, email}) {


    const { register, formState: { errors }, reset, handleSubmit } = useForm({

        defaultValues: {
            newName: name,
            newEmail: email
        },

    })

    const {updateUserAndEmail, isUpdatingNameAndEmail, updateNameAndEmailError} = useUpdateUser()

    //Update User NAme and Email

    const submitUpdatedUserNameAndEmail =(formData)=>{
        console.log(formData)
        updateUserAndEmail(formData)
    }
    return (
        <form className="space-y-4" onSubmit={handleSubmit(submitUpdatedUserNameAndEmail)}>
            {/* Full Name */}
            <div>
                <label className="block mb-1 font-normal text-sm">
                    Full Name
                </label>

                <input
                    type="text"
                    {...register("newName", {
                        required: "Full name is required",
                    })}
                    className="w-full text-sm border  border-gray-300  rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter full name"
                />

                {errors.newName && (
                    <p className="text-red-500 text-[0.6rem] mt-1">
                        {errors.newName.message}
                    </p>
                )}
            </div>

            {/* Email */}
            <div>
                <label className="block mb-1 font-normal text-sm">
                    Email
                </label>

                <input
                    type="email"
                    {...register("newEmail", {
                        required: "Email is required",
                    })}
                    className="w-full border border-gray-300 text-sm rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter email"
                />

                {errors.newEmail && (
                    <p className="text-red-500 text-[0.6rem] mt-1">
                        {errors.newEmail.message}
                    </p>
                )}
            </div>

            {/* Button */}
            <div className='flex justify-end'>
                <button
                    type="submit"
                    disabled= {isUpdatingNameAndEmail}
                    className=" bg-blue-500 text-white text-sm py-2 rounded-lg hover:bg-blue-700 transition p-2 mt-4 cursor-pointer"
                >
                    {isUpdatingNameAndEmail ? 'Updating' : " Update Profile"}
                </button>
            </div>
        </form>

    )
}





