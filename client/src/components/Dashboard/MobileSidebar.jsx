import React, { useState } from 'react'
import { FiLogOut } from 'react-icons/fi'
import { IoClose } from 'react-icons/io5'
import { NavLink } from 'react-router-dom'
import { FaOutdent, FaSignOutAlt, FaThList, FaUser } from 'react-icons/fa'

const MobileSidebar = React.memo(function MobileSidebar({ sideMenu, menuOpen, closeMenu, user, userLogout }) {
    console.log("Mobile aisde")

    return (
        <div className={`fixed top-0 transition-[left] duration-300 ease-in-out  overflow-scroll flex 
        w-full z-101 h-full bg-black/50 ${menuOpen ? 'left-0' : '-left-full'} md:hidden`} onClick={closeMenu}>

            <aside className='bg-slate-800 w-full max-w-90 flex-1 flex flex-col overflow-y-auto min-h-0    relative' onClick={(e) => e.stopPropagation()}>
                <div className='flex items-center justify-between p-4'>
                    <h1 className='text-2xl font-bold text-white text-center  w-full'>Shopify <br /> Inventory</h1>
                    <FaOutdent className='text-white text-2xl' onClick={closeMenu} />
                </div>

                <nav className='space-y-2 my-10 mx-8 '> {/* ← ADD overflow-y-auto min-h-0 flex-1 */}
                    <ul>
                        {sideMenu.map((eachLink, i) => (
                            <li key={eachLink.link} className='mb-4'>
                                <NavLink to={eachLink.link} end={i === 0} onClick={closeMenu}
                                    className={({ isActive }) => `flex items-center text-sm gap-2 px-4 py-3 font-medium transition-colors duration-200 ease-in ${isActive ? "bg-blue-900/40 text-blue-500 rounded-lg" : "text-white"}`}>
                                    <span className='mr-2'>{eachLink.icon}</span>
                                    {eachLink.title}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
                {/* */}
                <div className=' mt-auto w-full px-8 py-4'>
                    <div className='flex gap-4 w-fit py-2 px-2 rounded-md border border-white flex-wrap'>
                        <div className='flex gap-2 flex-wrap'>
                            <div className='size-10 rounded-full border-2 border-white flex items-center justify-center text-white'>
                                <FaUser />
                            </div>
                            <div className=''>
                                <p className='text-white mt-1 text-[10px]'>{user.name}</p>
                                <p className='text-white text-[8px]'>{user.email}</p>
                            </div>
                            {/*Logout button */}

                        </div>
                        <button className='text-white text-3xl' onClick={userLogout}><FiLogOut /></button>
                    </div>
                </div>
            </aside>

            {/*Log out */}



        </div>
    )
})

export default MobileSidebar
