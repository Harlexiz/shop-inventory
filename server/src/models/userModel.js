import mongoose from "mongoose";
import bcrypt from 'bcryptjs'



const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name'],
        trim: true,
    },

    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true,
        lowercase: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email',
        ],
    },

    password: {
        type: String,
        required: [true, 'Please add a password'],
        minlength: 6,
        select: false
        
    },

    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },

    shop: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Shop",
        
    },

    mustChangePassword:{
        type: Boolean,
        default: true // On first login, user must change password
    },

    isActive:{
        type: Boolean,
        default: true
    },

    resetPasswordToken: {
        type: String
    },
    resetPasswordExpire: {
        type: Date
    },
}, {timestamps: true})


userSchema.pre('save', async function () {
    
    //If the Password field is not modfied, move to the next operation
    if (!this.isModified("password")) {
        return // Do nothing and proceed with saving
    }
    this.password = await bcrypt.hash(this.password, 10)
})


userSchema.methods.matchPassword = async function(enteredPassword) {
    
    return await bcrypt.compare(enteredPassword, this.password)
}

export const userModel = mongoose.model('User', userSchema);