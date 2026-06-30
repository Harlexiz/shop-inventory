import React, { useState } from 'react'
import { createPortal } from 'react-dom'
import { useForm } from 'react-hook-form'
import ChangePassword from './ChangePassword'
import ChangeUser from './ChangeUser'

export default function EditUserModal({ onClose, user, shops }) {
  const { register, formState: { errors }, handleSubmit, reset } = useForm({
    defaultValues: {
      // productName: product.productName,
      email: user.email
      // unitPrice: product.unitPrice,
      // category: product.category,
      // lowstockThreshold: product.lowstockThreshold,
    },
  })



  const [admin, setAdmin] = useState(false)
  const toggleAdmin = () => {
    console.log("Admin toggled")
    setAdmin(prev => !prev);
  }

  const [tab, setTab] = useState('user')


  console.log("The user we intend to edit is ", shops)
  const onSubmit = (formData) => {
    console.log("Fomr Data is ", formData)
  }

  return createPortal(
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-100 p-5 '>

      {/* Modal */}
      <div className="relative  w-full max-w-100 h-125  bg-white rounded-2xl shadow-xl p-6 ">

        {/* Header */}
        <div className="flex justify-between  items-center">
          
            <h2 className="text-xl font-semibold text-gray-800">
              Edit User
            </h2>
           
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 border size-9 flex items-center justify-center cursor-pointer"
          >
            X
          </button>
        </div>


        <div className=' mt-2'>
          {/* Tabs */}
          <div className="flex border-b border-gray-200 gap-6">
            <button
              onClick={() => setTab("user")}
              className={` py-2 cursor-pointer text-sm font-medium transition-all ${tab === "user"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
                }`}
            >
              User Details
            </button>

            <button
              onClick={() => setTab("password")}
              className={`py-2  cursor-pointer text-sm font-medium transition-all ${tab === "password"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
                }`}
            >
              Change Password
            </button>
          </div>

          <div className='py-3'>
            {tab === 'user' && <ChangeUser user={user} shops={shops} onClose= {onClose} />}
            {tab === 'password' && <ChangePassword userID={user?._id} onClose= {onClose} />}

          </div>
        </div>





      </div>


    </div>, document.body
  )
}
