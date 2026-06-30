import { createContext, useContext, useEffect, useState } from "react";
import { useCurrentUser } from "../hooks/authHooks.js";
import { useQuery } from "@tanstack/react-query";
import api from "../api/axiosApi.js";



const ShopContext = createContext()
console.log("Shop Context run once")


export const ShopProvider = ({ children }) => {
    
    const { user } = useCurrentUser()
    const [currentShop, setCurrentShop] = useState(null)
    console.log("Shop Provider User is ", user)
    
    // Query to fetch All Shops 
    const { data: shops } = useQuery({
        queryKey: ['all-shops'],
        queryFn: async () => {
            const response = await api.get(`/shop/get-shops`);
            console.log("All shops fetched")

            return response.data;
        },
        enabled: user?.role === 'admin', // Enable only when search
        staleTime: Infinity,
        refetchOnWindowFocus: false,
       
    });

    


    useEffect(() => {

        if (!user) return;

        //Regular user => use assigned shop
        if (user.role !== "admin" && user.shop) {

            setCurrentShop(user.shop);
        }

        // Admin => pick first shop
        if (user.role === "admin" && shops?.allShops?.length) {

            setCurrentShop(shops?.allShops[0]);
        }

    }, [user, shops]);


    return <ShopContext.Provider value={{ shops, currentShop, setCurrentShop }}>
        {children}
    </ShopContext.Provider>

}



export const useShopContext = () => {
    const context = useContext(ShopContext);
    if (!context) {
        throw new Error('useShopContext must be used within an ShopProvider');
    }
    return context;
};