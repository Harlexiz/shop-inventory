import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthContext } from '../../context/AuthContext'

export default function ProtectedRoute({children}) {
  
   const  { isAuthenticated, isLoading, user} = useAuthContext()
   
   if(isLoading){
    return null
   }
    
    if (!isAuthenticated) {
        console.log("failed to access ", user)
        return <Navigate to={'/login'} replace />
    }
    
    return children ? children : <Outlet />
}
