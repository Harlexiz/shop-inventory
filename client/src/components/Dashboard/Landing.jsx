import React, { useCallback, useState } from 'react'
import { FaClipboardList, FaUser, FaTachometerAlt, FaEdit, FaPenSquare, FaBell, FaChevronLeft, FaXbox, FaClosedCaptioning, FaUsers } from 'react-icons/fa'
import { Outlet } from 'react-router-dom'
import { IoAddCircleOutline } from "react-icons/io5"
import { FaBoxes } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import SwitchShop from './SwitchShop'
import Header from './Header'
import MobileSidebar from './MobileSidebar'
import DesktopAside from './DesktopAside'
import { HiUsers } from 'react-icons/hi'
import { ErrorBoundary } from 'react-error-boundary'
import { useCurrentUser, useLogout } from '../../hooks/authHooks'



const sideMenu = [
  {
    title: "Dashboard",
    link: "",
    icon: <FaTachometerAlt />
  },
  {
    title: "Profile",
    link: "profile",
    icon: <HiUsers />

  },
  {
    title: "Add Product",
    link: "add-product",
    icon: <IoAddCircleOutline />
  },
  {
    title: "Manage Product",
    link: "manage-product",
    icon: <FaBoxes />
  },
  {
    title: "Stock History",
    link: "stock-history",
    icon: <FaHistory />
  },



  {
    title: "Manage Users",
    link: "manage-users",
    icon: <FaUsers />,
    adminOnly: true
  }
]

const routeTitles = {
  '/dashboard': 'Dashboard',
  '/dashboard/profile': "Profile",
  '/dashboard/create-post': "Create Post",
  '/dashboard/manage-posts': "Manage Post",
  '/dashboard/notification': "Notifications"

}





console.log("Oustie")


export default function Landing() {
  const { user } = useCurrentUser()
  const { logout, isLoggingOut } = useLogout()
  console.log("LAnding page rendered ", user)

  const [menuOpen, setMenuOpen] = useState(false)
  //Function is created by reference. useCallback ensures these functions are not recreated when the component rerenders
  const toggleMenu = useCallback(() => setMenuOpen(prev => !prev), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])


  const userLogout = useCallback(() => logout(), [])



  return (
    <div className="bg-[#E8EAED] min-h-screen">

      {/* Desktop Aside */}

      <DesktopAside sideMenu={sideMenu} user={user} userLogout={userLogout} />

      {/*Mobile Aside */}
      <MobileSidebar sideMenu={sideMenu} menuOpen={menuOpen} closeMenu={closeMenu} user={user} userLogout={userLogout} />

      <Header menuOpen={menuOpen} onToggle={toggleMenu} user={user} />



      <main
        className="mt-[64px] md:fixed md:mt-0 bg-[#F7F8FA] rounded-xl overflow-y-auto p-6 "
        style={{
          top: 'calc(16px + 64px + 16px)',
          left: 'calc(260px + 32px)',
          right: '16px',
          bottom: '16px',
        }}
      >
        <ErrorBoundary fallbackRender={({ error, resetErrorBoundary }) => (
          <div className="p-6 text-center">
            <p className="text-red-500">{error.message}</p>
            <button onClick={resetErrorBoundary}>Try again</button>
          </div>
        )}>
          <Outlet />
        </ErrorBoundary>



      </main>

    </div>
  )
}



