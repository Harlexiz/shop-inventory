import React from 'react'
import { FiBox, FiLogOut } from 'react-icons/fi'
import { NavLink } from 'react-router-dom'
import SwitchShop from './SwitchShop'
import { useAuthContext } from '../../context/AuthContext'
import { useLogout } from '../../hooks/authHooks'

const DesktopAside = React.memo(function DesktopAside({ role, sideMenu }) {
    const { user } = useAuthContext()
    const { logout, isLoggingOut } = useLogout()

    const logoutUser = () => {
        logout()
    }
    return (



        <aside className="hidden md:block fixed top-4 left-4 bottom-4 w-65 bg-slate-800 rounded-xl z-50 ">
            <h1 className='text-xl font-bold p-4 text-center text-white'> Shopify <br /> Inventory</h1>
            <ul className='flex justify-between flex-col mt-10 mx-4'>
                {sideMenu.map((menu, i) => {
                    if (menu.adminOnly && user.role !== "admin") {
                        return null;
                    }

                    return (
                        <li key={i} className=' text-white mb-4'>

                            <NavLink to={menu.link} end={i === 0}

                                className={({ isActive }) => ` font-medium text-sm flex items-center gap-2 px-4 py-3 hover:text-blue-500 ${isActive ? 'bg-blue-900/40 text-blue-500 rounded-lg' : ''}
                                 transition-colors duration-200 ease-in`}>
                                <span className='text-xl mr-2'>{menu.icon}</span>
                                {menu.title}

                            </NavLink>
                        </li>
                    )
                })}
            </ul>




            <button onClick={logoutUser}
                className='cursor-pointer p-4 mt-8 text-white flex items-center'>
                <FiLogOut className='mr-2' />
                {isLoggingOut ? "Logging out..." : "Logout"}
            </button>

        </aside>



    )
})


export default DesktopAside
