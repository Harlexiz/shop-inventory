import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
    //Automatic ID
    productName: {
        type: String,
        required: true,
        
    },
    shopId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Shop'
    },
    quantity:{
        type: Number,
        required: true,
    },
    unitPrice: {
        type: Number,
        required: true
    },
    category:{
        type: String
    },
    lowstockThreshold:{
       type: Number,
       required: true
    },
    inventoryValue:{
        type: Number,
        required: true
    }
    
}, {timestamps: true})


export const productModel = mongoose.model("Product", productSchema)