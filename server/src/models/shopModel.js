import mongoose from "mongoose";



const shopSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    location:{type:String},
    createdBy:{
        type: String,
        
    }

}, {timestamps: true})


export const shopModel = mongoose.model("Shop", shopSchema)