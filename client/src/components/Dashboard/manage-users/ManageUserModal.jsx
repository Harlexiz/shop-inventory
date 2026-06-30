import React from 'react'
import { createPortal } from 'react-dom'
import { FaTimes, FaTimesCircle, FaUser, FaXbox } from 'react-icons/fa'

import InfoItem from '../manage-users/InfoItem'
import { useActivateUser } from '../../../hooks/authHooks'


const userActive = (bool) => {
    if (bool) {
        return <span className=' bg-green-200 p-1 rounded text-green-700 mt-1.5 w-fit'>active</span>
    } else {
        return <span className=' bg-red-200 p-1 rounded text-red-700 mt-1.5 w-fit'>inactive</span>
    }

}


const userRole = (role) => {
    if (role === 'user') {
        return <span className=' bg-blue-200 p-1 rounded text-blue-600 mt-1.5 w-fit'>user</span>
    } else {
        return <span className=' bg-purple-200 p-1 rounded text-purple-700 mt-1.5 w-fit'>admin</span>
    }
}

export default function ManageUserModal({ user, onClose }) {

    const {mutate, isPending} = useActivateUser()

    const activateUser = ()=>{
        mutate(user?._id, {
            onSuccess: ()=>{
                onClose()
            }
        })
       
    }

    console.log("User in shop down ", user)
    return createPortal(
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-100 p-5'
            onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className='bg-white rounded-2xl w-full max-w-120 shadow-2xl overflow-hidden'>

                {/* Modal Header */}
                <div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-gray-300 px-6 py-4">
                        <h2 className="text-xl font-semibold text-gray-800">
                            User Details
                        </h2>

                        <button
                            onClick={onClose}
                            className="rounded-lg px-4 py-2  transition hover:bg-gray-100 border cursor-pointer"
                        >
                            <FaTimes />
                        </button>
                    </div>

                </div>
                {/*Profile Section */}

                <div className=" px-6 py-8">
                    <div className='flex gap-2 flex-wrap'>
                        <div className={`flex  shrink-0 h-20 w-20 items-center justify-center rounded-full ${user?.role === 'user' ? 'bg-blue-100' : 'bg-purple-100'}`}>
                            <FaUser size={40} className={`${user?.role === 'user' ? 'text-blue-600 ' : 'text-purple-600'}`} />
                        </div>

                        <div>
                            <h3 className="mt-2 text-xl font-semibold text-gray-800">
                                {user?.name}
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                {user?.email}
                            </p>
                        </div>

                    </div>


                </div>

                {/* Information Sections */}
                <div className="space-y-4 px-6 pb-6">
                    {/* Account Information */}
                    <div className="rounded-xl border border-gray-200 p-5">
                        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
                            Account Information
                        </h4>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <InfoItem label="Name" value={user?.name} />
                            <InfoItem label="Email" value={user?.email} />
                            <InfoItem label="Role" value={userRole(user?.role)} />
                            <InfoItem label="Shop" value={user?.shop?.name} />
                            <InfoItem label="Account Status" value={userActive(user?.isActive)} />
                            {/* <InfoItem label="Shop ID" value={user?.shop} /> */}
                        </div>
                        <button disabled={user?.isActive }
                        onClick={activateUser}
                        className='mt-4 rounded-md px-2 py-1 text-sm bg-blue-500 cursor-pointer text-white inline-block disabled:cursor-not-allowed disabled:opacity-50'>
                           {`${isPending ?  'Activating' : 'Activate'}`}
                        </button>
                    </div>



                </div>




            </div>




        </div>, document.body
    )
}
