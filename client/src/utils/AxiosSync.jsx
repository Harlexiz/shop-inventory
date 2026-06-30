import React from 'react'

import { useEffect } from 'react'
import api from '../api/axiosApi'

import { useCurrentUser } from '../hooks/authHooks'
import { useShopContext } from '../context/ShopContext'

export default function AxiosSync() {
    const {user} = useCurrentUser()
    const {currentShop} = useShopContext()
    

    useEffect(()=>{
        if(user?.role === 'admin' && currentShop){
            console.log("This was set")
            api.defaults.headers.common['shopId'] = currentShop?._id
        }else{
            delete api.defaults.headers.common['shopId']
        }
    }, [user, currentShop])
  return null
}
