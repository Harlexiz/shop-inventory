import React from 'react'

export default function ManageUserModal({ user, onClose }) {
    return (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-1000 p-5'
            onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className='bg-white rounded-2xl w-full max-w-120 shadow-2xl overflow-hidden'>

                {/* Modal Header */}
                <div className='px-6 py-5 border-b border-slate-100 flex justify-between items-start'>
                    <div>
                        Modal Header
                    </div>
                    <button onClick={onClose} className='bg-slate-50 border-none rounded-lg w-8 h-8 cursor-pointer text-base text-slate-500 flex items-center justify-center'>✕</button>
                </div>

                <div style={{ padding: "24px" }}>
                    Modal Body

                </div>
            </div>
        </div>
    )
}
