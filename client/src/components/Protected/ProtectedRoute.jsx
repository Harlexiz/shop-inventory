import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
// import { useAuthContext } from '../../context/AuthContext'
import { useCurrentUser } from '../../hooks/authHooks'
import Loader from '../../utils/Loader'

export default function ProtectedRoute({ children }) {


    const {user, isAuthenticated, isLoading} = useCurrentUser()
    // const { isAuthenticated, isLoading, user } = useAuthContext()

    const location = useLocation()

    if (isLoading) {
        return <div className='bg-white fixed inset-0 flex items-center justify-center'>
            <Loader />

        </div>
    }

    console.log("Protectted ROute RUns ")

    if (!isAuthenticated) {
        console.log("failed to access ", user)
        return <Navigate to={'/login'} replace />
    }

    

    if (user.mustChangePassword && location.pathname !== '/change-password') {
        return <Navigate to={'/change-password'} replace />
    }

    if (
        !user.mustChangePassword &&
        location.pathname === '/change-password'
    ) {
        return <Navigate to="/dashboard" replace />;
    }


    return children ? children : <Outlet />
}
