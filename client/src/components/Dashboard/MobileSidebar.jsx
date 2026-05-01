import React, { useState } from 'react'
import { FiLogOut } from 'react-icons/fi'
import { IoClose } from 'react-icons/io5'
import { NavLink } from 'react-router-dom'
import {  FaOutdent, FaThList } from 'react-icons/fa'

const MobileSidebar = React.memo(function MobileSidebar({ sideMenu, menuOpen, closeMenu }) {
    console.log("Mobile aisde")

    return (
        <div>
            {menuOpen &&
                <div className='fixed bg-black/65 inset-0 z-300 md:hidden' onClick={closeMenu}>
                    {/*Overlay */}
                </div>
            }
            <aside className={`fixed inset-y-0 left-0 z-301 w-75 bg-slate-800 transform transition-transform duration-300 ease-in-out
        ${menuOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden`}>

                <div className='flex items-center justify-between p-4'>
                    <h1 className='text-2xl font-bold text-white text-center  w-full'>Shopify <br /> Inventory</h1>
                    <FaOutdent className='text-white text-2xl' onClick={closeMenu} />
                </div>

                <nav className='space-y-2 mt-10 mx-8'>
                    <ul className=''>
                        {sideMenu.map((eachLink, i) => (
                            <li key={eachLink.link} className='mb-4'>
                                <NavLink to={eachLink.link} end={i === 0} onClick={closeMenu}
                                    className={({ isActive }) => `flex items-center gap-2 px-4 py-3 font-medium transition-colors duration-200 ease-in ${isActive ? "bg-blue-900/40 text-blue-500 rounded-lg" : "text-white"}`}>
                                    <span className='mr-2'> {eachLink.icon}</span>
                                   {eachLink.title}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                </nav>

                <button
                    className='p-4 mt-8 text-white flex items-center'><FiLogOut className='mr-2' />
                    Logout
                </button>



            </aside>

        </div>
    )
})

export default MobileSidebar
