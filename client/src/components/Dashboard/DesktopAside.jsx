import React from 'react'
import { FiBox, FiLogOut } from 'react-icons/fi'
import { NavLink } from 'react-router-dom'
import SwitchShop from './SwitchShop'

import { FaUser } from 'react-icons/fa'

const DesktopAside = React.memo(function DesktopAside({ role, sideMenu, user, userLogout }) {

    return (

        <aside className="hidden md:flex md:flex-col fixed top-4 left-4 bottom-4 w-65 bg-slate-800 rounded-xl z-50 overflow-y-auto scrollbar-hide">
            <h1 className='text-xl font-bold p-4 text-center text-white'> Shopify <br /> Inventory</h1>
            <ul className='flex justify-between flex-col my-10 mx-4'>
                {sideMenu.map((menu, i) => {
                    if (menu.adminOnly && user.role !== "admin") {
                        return null;
                    }

                    return (
                        <li key={i} className=' text-white mb-4'>

                            <NavLink to={menu.link} end={i === 0}

                                className={({ isActive }) => ` font-medium text-xs flex items-center gap-2 px-4 py-3 hover:text-blue-500 ${isActive ? 'bg-blue-900/40 text-blue-500 rounded-lg' : ''}
                                 transition-colors duration-200 ease-in`}>
                                <span className='text-xl mr-2'>{menu.icon}</span>
                                {menu.title}

                            </NavLink>
                        </li>
                    )
                })}
            </ul>




            <div className="mt-auto mb-4 flex items-center justify-between px-4 py-3  border-gray-200  flex-wrap gap-2">
                <div className="flex items-center gap-3">
                    <div className='size-8 rounded-full border-2 border-dotted border-white flex items-center justify-center text-white'>
                        <FaUser />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-medium text-white">
                            {user?.name}
                        </span>
                        <span className="text-[9px] text-white ">
                           {user?.email}
                        </span>
                    </div>
                </div>

                <button onClick={userLogout} className=''>
                    <FiLogOut className=" text-white text-xl" /> {/* Lucide icon */}
                </button>
            </div>

        </aside>



    )
})


export default DesktopAside
