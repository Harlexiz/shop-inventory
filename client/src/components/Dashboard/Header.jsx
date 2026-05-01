import React, { memo } from 'react'
import { FaBars } from 'react-icons/fa'
import capitalize from '../../utils/capitalize'
import { useAuthContext } from '../../context/AuthContext'
const Header = memo(function Header({ menuOpen, onToggle, name, role, user }) {

    console.log("header was rendered")

    return (

        < header className="fixed right-0 top-0 md:top-4   left-0 md:left-[calc(260px+32px)] md:right-4 h-16 bg-[#F7F8FA] rounded-xl  z-50 shadow-md" >

            <div className='flex items-center justify-between relative  h-full px-4'>

                <div
                    className='size-12 cursor-pointer text-3xl bg-slate-800 text-white rounded-full ring-1 flex shrink-0 items-center justify-center'>
                    {user?.name[0]}
                </div>

                <div className='flex items-center gap-2 '>
                    <button className=' md:hidden text-xl' onClick={onToggle}><FaBars /></button>
                    <h1 className='text-xl font-semibold'>Text</h1>
                </div>

            </div>

        </header >
    )
})

export default Header
