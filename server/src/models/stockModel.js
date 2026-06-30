import mongoose, { mongo } from "mongoose";



const stockSchema = new mongoose.Schema({
    productId: { type:  mongoose.Schema.Types.ObjectId, ref: 'Product' },
    shopId: { type:  mongoose.Schema.Types.ObjectId, ref: 'Shop' },
    action: { type: String, enum: ['sale', 'restock',  'damage', 'new'] }, 
    // Unit price  // Price the product was sold
    quantity: {type: Number, required: true},
    quantityBefore: {type: Number, required: true},   // stock before the action
    quantityAfter: {type: Number, required: true},   // stock after the action
    note: String,
    createdBy: {type: String, required: true},
   
}, {timestamps: true})


export const stockModel = mongoose.model('StockHistory', stockSchema)