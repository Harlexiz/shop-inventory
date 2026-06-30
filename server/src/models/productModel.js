import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
    //Automatic ID
    productName: {
        type: String,
        required: true,

    },
    shopId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Shop'
    },
    quantity: {
        type: Number,
        required: true,
    },
    unitPrice: {
        type: Number,
        required: true
    },
    category: {
        type: String
    },
    lowstockThreshold: {
        type: Number,
        required: true
    },
    inventoryValue: {
        type: Number,
        required: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    deletedAt: {
        type: Date,
        default: null
    },
    deletedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },

}, { timestamps: true })


export const productModel = mongoose.model("Product", productSchema)