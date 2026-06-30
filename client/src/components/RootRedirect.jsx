import React from 'react'
// import { useAuthContext } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'
import { useCurrentUser } from '../hooks/authHooks'

export default function RootRedirect() {

    // const {isAuthenticated, isLoading} = useAuthContext()
    const {isAuthenticated, isLoading} = useCurrentUser()

    if(isLoading){
        return <div>Page they load o..... RootRedirect.jsx</div>
    }
  return isAuthenticated ? <Navigate to={'/dashboard'} replace/> : <Navigate  to={'/login'} replace />
}
