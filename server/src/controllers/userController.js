import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs';
import { userModel } from '../models/userModel.js';
import { shopModel } from '../models/shopModel.js';
import { productModel } from '../models/productModel.js';
import mongoose from 'mongoose';


// Generate JWT Token
const generateToken = (id, role, email, shop) => {
    return jwt.sign({ id, role, email, shop }, process.env.JWT_SECRET_KEY, {
        expiresIn: process.env.JWT_EXPIRE || '7d',
    });
};

// Set cookie options
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};



// USer Registration

export const register = async (req, res) => {
    const { fName, lName, email, password, shop, admin } = req.body;
    if ([fName, lName, email, password, shop].some(field => !field)) {
            return res.status(400).json({ message: "All fields are required" });
        }
    console.log("Starting Registratipon")
    try {
        
        console.log(req.body)
        // Check if user exists
        const userExists = await userModel.findOne({ email });
        console.log("Hin reac gere ")
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: 'User already exists',
            });
        }
        console.log(userExists)

        //Find if shop exists
        const shopExists = await shopModel.findById( shop )
        if (!shopExists) {
            return res.status(400).json({ message: "Shop does not exist" })
        }

        // Create user
        const user = new userModel({
            name: fName + " " + lName,
            email,
            password,
            role: admin ? 'admin' : 'user',
             ...( !admin && { shop } ),
        });


        await user.save()


        // Send response
        res.status(201).json({
            message: "User Created Succesfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                shop: user.shop
            },
        });
    } catch (error) {

        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message,
        });
    }
};


// User Login


export const login = async (req, res) => {
    console.log("route accessed ")
    try {
        const { email, password } = req.body;

        // Validate email & password
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password',
            });
        }

        // Check for user
        const user = await userModel.findOne({ email }).select('+password').populate("shop");
        console.log(user)
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials',
            });
        }



        // Check password
        const isPasswordMatch = await user.matchPassword(password);
        console.log(isPasswordMatch)
        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials',
            });
        }

        // Generate token
        const token = generateToken(user._id, user.role, user.email, user.shop?._id);


        // Set cookie
        res.cookie('token', token, cookieOptions);

        // Send response
        console.log(user.shop)
        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                shop: user.shop
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message,
        });
    }
};


// Logout User

export const logout = async (req, res) => {
    try {
        // Clear the cookie
        res.cookie('token', 'none', {
            httpOnly: true,
            expires: new Date(Date.now() + 10 * 1000), // 10 seconds
        });

        res.status(200).json({
            success: true,
            message: 'User logged out successfully',
        });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
};



//Get Current USer
export const getCurrentUser = async (req, res) => {
 console.log("Request for user")
    try {
        const { _id, name, email, role, shop } = req.user
        const selectedShop = req.shopId

        return res.status(200).json({
            success: true,
            user: {
                id: _id,
                name,
                email,
                shop,
                role

            },
        });
    } catch (error) {

        return res.status(500).json({
            success: false,
            message: 'Server error',
        });

    }
};


// Get all users (Admin Only)

export async function getAllUsers(req, res) {

    try {
        const allUsers = await userModel.find().select("-password")
        return res.status(200).json({
            count: allUsers.length,
            allUsers,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }


}

//  Refresh token

export const refreshToken = async (req, res) => {
    try {
        // Get token from cookie
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'No token provided',
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Check if user still exists
        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'User not found',
            });
        }

        // Generate new token
        const newToken = generateToken(user._id, user.role, user.email, user.shop);

        // Set new cookie
        res.cookie('token', newToken, cookieOptions);

        res.status(200).json({
            success: true,
            message: 'Token refreshed successfully',
        });
    } catch (error) {

        res.status(401).json({
            success: false,
            message: 'Invalid or expired token',
        });
    }
};











// @desc    Update password
// @route   PUT /api/auth/update-password
// @access  Private
export const updatePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        const user = await User.findById(req.user.id).select('+password');

        // Check current password
        const isMatch = await user.matchPassword(currentPassword);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Current password is incorrect',
            });
        }

        // Update password
        user.password = newPassword;
        await user.save();

        // Generate new token
        const token = generateToken(user._id);
        res.cookie('token', token, cookieOptions);

        res.status(200).json({
            success: true,
            message: 'Password updated successfully',
        });
    } catch (error) {
        console.error('Update password error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
};





//User Datas to be displayed on the frontend according to the shop

// Get Stats

export async function getStats(req, res) { // Midddleware will be protect and setShop
   

    
    try {
        console.log("Getting stats")
        const role = req.user.role
        // console.log(role, "is trtying to get stats")

        // Get shopid from middleware
        const selectedShop = req.shopId

        console.log(selectedShop)

        const stats = await productModel.aggregate([
            {
                $match: { // Match products where shopId is the same as selectedShop
                    shopId: new mongoose.Types.ObjectId(selectedShop),

                }
            },
            {
                // Group matched results together
                $group: {
                    _id: null,
                    totalProducts: { $sum: 1 }, // For each product in the result, add 1. This helps to count the total products in that shop
                    totalUnits: { $sum: "$quantity" }, // Sum up the quantity for each product to get the total unit in stock
                    inventoryValue: { $sum: "$inventoryValue" }, // Get the total value of all the products in a stock
                    lowStockCount: {
                        $sum: {
                            $cond: [{ $lte: ["$quantity", "$lowstockThreshold"] }, 1, 0] // if product quantity is less than or equal to lowStockThreshold, add 1 else add 0
                        }
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    totalProducts: 1,
                    totalUnits: 1,
                    inventoryValue: 1,
                    lowStockCount: 1,
                }
            }

        ]);
        // if shop has no products yet
        const result = stats[0] ?? {
            totalProducts: 0,
            totalUnits: 0,
            inventoryValue: 0,
            lowStockCount: 0,
        }

        return res.status(200).json({ message: "Stats fetched succesfully", data: result })
    } catch (error) {
        return res.status(500).json({ message: "Server Error", error: error.message })
    }
}