import mongoose from "mongoose";
import { shopModel } from "../models/shopModel.js";


export const setShop = async (req, res, next) => {
    try {


       
        // Get user role and shopId from isAuth middleware
      
        const { role, shop } = req.user
       
        if (role === "user") {
            req.shopId = shop._id;
            return next()
        }

        
        
        
        
        //Admin
        
       
        const selectedShop = req.headers.shopid || req.params.shopId;
        
        //If it not avaailable
        
     
        if (!selectedShop) {
           
            return res.status(400).json({ message: "Shop not specified" })
        }

       

        // Verify shop
        const shopExists = await shopModel.findById(selectedShop)
        if (!shopExists) {
             
            return res.status(404).json({ message: "Shop not found" })
        }
       
        req.shopId = selectedShop;
        console.log("Selected shop is ", selectedShop)
       console.log("Shop Stage Passed")
        next()
    } catch (error) {
        return res.status(500).json({message:"Server Error", error:error.message})
    }
}