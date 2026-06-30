import React from 'react'
import { createPortal } from 'react-dom'
import { HiOutlineUserRemove } from 'react-icons/hi'
import { useDisableUser } from '../../../hooks/authHooks'

export default function DeleteUserModal({ user, onClose }) {

    const {mutate, isPending} = useDisableUser()

    const  disableUser = ()=>{
       mutate(user._id, {
        onSettled:()=>{
            onClose()
        }
       })
    }

    return createPortal(
        <div className=' bg-black/50  fixed inset-0 z-100 p-7 flex items-center justify-center'>
            {/*Disable User */}
            <div className="relative w-full max-w-md rounded-2xl bg-white shadow-xl">
                <div className="p-6">
                    {/* Icon */}
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                        <HiOutlineUserRemove className="h-8 w-8 text-red-600" />
                    </div>

                    {/* Content */}
                    <div className="text-center">
                        <h2 className="text-xl font-semibold text-slate-900">
                            Disable User
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            Are you sure you want to disable{" "}
                            <span className="font-semibold text-slate-700">
                                {user?.name || "this user"}
                            </span>
                            ?
                        </p>

                        <p className="mt-2 text-sm text-slate-500">
                            The user will no longer be able to access the system until
                            their account is re-enabled.
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isPending}
                            className="flex-1 rounded-xl text-sm cursor-pointer border border-slate-300 py-3 px-2 font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={disableUser}
                            disabled={isPending}
                            className="flex-1 text-sm rounded-xl cursor-pointer bg-red-600 px-2 py-3 font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            {isPending ? "Disabling..." : "Disable User"}
                        </button>
                    </div>
                </div>
            </div>
        </div>, document.body
    )
}
