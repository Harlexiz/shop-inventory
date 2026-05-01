import { Children, createContext, useContext } from 'react'
import {useCurrentUser } from '../hooks/authHooks.js'
import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../api/axiosApi.js'



const AuthContext = createContext()
console.log("Context rendering everytime")
export const AuthProvider = ({ children }) => {
  // Get only user here
  const { user, isLoading, error, isAuthenticated } = useCurrentUser() 

 
  // Current Shop is an Object Dont forget
  const [currentShop, setCurrentShop] = useState(null)

  // Query to fetch All Shops 
  const { data: shops } = useQuery({
    queryKey: ['all-shops'],
    queryFn: async () => {
      const response = await api.get(`/shop/get-shops`);
      return response.data;
    },
    enabled: user?.role === 'admin', // Enable only when search
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    onError: (error) => {
      console.error('Error fetching shops', error);
    },
  });






  // const shop = "69ba066a89aaf1d8f62af923"

  useEffect(() => {

    if (!user) return;

    //Regular user → use assigned shop
    if (user.role !== "admin" && user.shop) {
      
      setCurrentShop(user.shop);
    }

    // Admin → pick first shop
    if (user.role === "admin" && shops?.allShops?.length) {

      setCurrentShop(shops?.allShops[0]);
    }

  }, [user, shops]);




  return <AuthContext.Provider value={{ user, isLoading, error, isAuthenticated, shops, currentShop, setCurrentShop }}>
    {children}
  </AuthContext.Provider>
}



export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};