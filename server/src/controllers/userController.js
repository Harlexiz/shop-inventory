import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs';
import { userModel } from '../models/userModel.js';
import { shopModel } from '../models/shopModel.js';
import { productModel } from '../models/productModel.js';
import mongoose from 'mongoose';


// Generate JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET_KEY, {
        expiresIn: process.env.JWT_EXPIRE || '2d',
    });
};

// Set cookie options
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 2 * 24 * 60 * 60 * 1000, // 2 days
};



// USer Registration

export const registerUser = async (req, res) => {
    const { fName, lName, email, password, shop, admin } = req.body;
    if ([fName, lName, email, password].some(field => !field)) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {


        // Check if user exists
        const userExists = await userModel.findOne({ email });

        if (userExists) {
            return res.status(400).json({
                success: false,
                message: 'User already exists',
            });
        }

        //Find if shop exists

        if (!admin) { // If user is not an admin, check if their assigned shop exists
            const shopExists = await shopModel.findById(shop)
            if (!shopExists) {
                return res.status(400).json({ message: "Shop does not exist" })
            }

        }


        // Create user
        const user = new userModel({
            name: fName + " " + lName,
            email,
            password,
            role: admin ? 'admin' : 'user',
            ...(!admin && { shop }),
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
                ...(!admin && { shop: user.shop })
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

    try {
        const { email, password } = req.body;
        console.log("Started Logging in ooo ")

        // Validate email & password
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password',
            });
        }

        // Check for user
        const user = await userModel.findOne({ email }).select('+password').populate("shop");


        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials',
            });
        }





        // Check password
        const isPasswordMatch = await user.matchPassword(password);

        if (!isPasswordMatch) {
            return res.status(401).json({
                message: 'Invalid credentials',
            });
        }

        if (!user.isActive) {
            console.log("User Inactive")
            return res.status(403).json({
                message: "Account is disabled",
            });
        }

        // Generate token
        const token = generateToken(user._id);


        // Set cookie
        res.cookie('token', token, cookieOptions);

        // Send response

        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                mustChangePassword: user.mustChangePassword,
                ...(user.role === 'user' && { shop: user.shop })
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

        res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
};



//Get Current User
export const getCurrentUser = async (req, res) => {
    console.log("Current User in the system is being gotten")

    try {
        const { _id, name, email, role, shop, mustChangePassword } = req.user
        const selectedShop = req.shopId

        console.log("It is ", req.user)

        return res.status(200).json({
            success: true,
            user: {
                id: _id,
                name,
                email,
                role,
                mustChangePassword,
                ...(shop && { shop }),

            },
        });
    } catch (error) {

        return res.status(500).json({
            success: false,
            message: 'Server error',
        });

    }
};







//Update Username and Email
export async function updateUsernameAndEmail(req, res) {
    try {
        const { newName, newEmail } = req.body;
        //Gte user ID
        const { _id, email } = req.user

        // Validate at least one field is provided
        if (!newName && !newEmail) {
            return res.status(400).json({
                message: 'Please provide a name or email',
            });
        }

        const updates = {};
        if (newName) updates.name = newName.trim();
        if (newEmail) updates.email = newEmail.toLowerCase().trim();


        if (newEmail) {
            // Skip the duplicate check and update entirely if it's their current email
            if (email === updates.email) {
                delete updates.email;
            } else {
                // Check if email is already taken by another user
                const emailInUse = await userModel.findOne({ email: updates.email });
                if (emailInUse) {
                    return res.status(409).json({
                        success: false,
                        message: 'Email is already associated with another account',
                    });
                }
            }
        }

        const updatedUser = await userModel.findByIdAndUpdate(
            _id,
            updates,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            message: 'Profile updated successfully',
            updatedUser

        });
    } catch (error) {
        res.status(500).json({ message: error.message || "Error Updating User" })
    }

}






// Update user password (from Profile)

export async function updatePassword(req, res) {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Please provide current and new password',
            });
        }


        // Check if current password matches
        const isMatch = await req.user.matchPassword(currentPassword);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Current password is incorrect',
            });
        }

        // Prevent reusing the same password
        const isSamePassword = await req.user.matchPassword(newPassword);



        if (isSamePassword) {
            return res.status(400).json({
                message: 'New password cannot be the same as your current password',
            });
        }

        // Update password (pre-save hook will hash it)
        req.user.password = newPassword

        await req.user.save()

        // Generate new token
        const token = generateToken(req.user._id);


        // Set cookie
        res.cookie('token', token, cookieOptions);

        res.status(200).json({
            message: 'Password updated successfully',
        });


    } catch (error) {
        res.status(500).json({
            message: 'Server error',
        });
    }

}


// CHnage Password (User must chnage password)

export async function resetUserPassword(req, res) {
    // Passes through middilware Protect ()

    try {
        const { newPassword } = req.body;  // Recieve new password 
        console.log("The new Paswword ", newPassword)

        const isSamePassword = await req.user.matchPassword(newPassword);
        if (isSamePassword) {
            return res.status(400).json({
                message: 'New password cannot be the same as your current password',
            });
        }

        // Update password (pre-save hook will hash it)
        req.user.password = newPassword

        req.user.mustChangePassword = false

        await req.user.save()

        // Generate new token
        const token = generateToken(req.user._id);


        // Set cookie
        res.cookie('token', token, cookieOptions);

        res.status(200).json({
            message: 'Password updated successfully',
        });



    } catch (error) {
        return res.status(500).json({ messaage: "Server Error", error: error.messaage })
    }


}






// Get all users (Admin Only)

export async function getAllUsers(req, res) {


    try {
        // I dont need a selected shop here since admin is working on all users

        const {
            search,
            role,
            shop
        } = req.query;
        console.log("We are trying to fetch all users")
        console.log("The request query is ", req.query)
        const page = parseInt(req.query.page) || 1
        const limit = 5
        const skip = (page - 1) * limit

        console.log("Shop is ", shop)

        // Build Query
        const query = {

        };

        if (search && search !== "undefined") {

            query.name = { $regex: search, $options: "i" };
        }

        // Filters

        if (role && role !== "undefined") {
            query.role = role
        }

        if (shop) {
            query.shop = shop

            if (role === "admin") {
                return res.status(404).json({ messaage: "Admin Users not found" })
            }
        }

        console.log("The query is njow ", query)

        // exclude current user
        query._id = { $ne: req.user._id };
        console.log("Qyery2 ", query)
        const totalUsers = await userModel.countDocuments(query)
        const users = await userModel.find(query).populate('shop', 'name').select("-password").sort({ createdAt: -1 }).skip(skip).limit(limit);
        if (!users) {
            return res.status(404).json({ messaage: "Users not found" })
        }


        // Calculate total pages
        const totalPages = Math.ceil(totalUsers / limit)
        // Reset Page number if it exceeds total pages
        if (page > totalPages) {
            page = 1;
        }




        return res.status(200).json({
            message: "Users fetched succesfully",
            data: users,
            pagination: {
                totalUsers,
                page,
                limit,
                totalPages

            }
        })


    } catch (error) {

        return res.status(500).json({ messaage: "Server Error", error: error.message })

    }

}



// Get Users Stats 

export async function getUsersStats(req, res) {
    // Only Admin can do this.
    try {
        const stats = await userModel.aggregate([

            {
                $facet: {
                    total: [
                        { $count: "count" }
                    ],

                    active: [
                        { $match: { isActive: true } },
                        { $count: "count" }
                    ],

                    inactive: [
                        { $match: { isActive: false } },
                        { $count: "count" }
                    ],

                    admins: [
                        { $match: { role: "admin" } },
                        { $count: "count" }
                    ],
                },
            },

            {
                $project: {
                    total: { $ifNull: [{ $arrayElemAt: ["$total.count", 0] }, 0] },
                    active: { $ifNull: [{ $arrayElemAt: ["$active.count", 0] }, 0] },
                    inactive: { $ifNull: [{ $arrayElemAt: ["$inactive.count", 0] }, 0] },
                    admins: { $ifNull: [{ $arrayElemAt: ["$admins.count", 0] }, 0] },
                },
            },


        ])

        return res.status(200).json({
            data: stats[0],
        });

    } catch (error) {
        return res.status(500).json({ message: "Server Error", error: error.messaage })
    }


}


// Edit User (Admin Only)

export async function editUSer(req, res) {

    try {
        const { userID } = req.params;
        console.log("My reqyest is ", req.body)
        const { name, email, isAdmin, shop } = req.body;
        if (!name || !email || typeof isAdmin === 'undefined') {
            return res.status(400).json({
                message: 'Provide relevant fields.',
            });
        }

        if (typeof isAdmin !== 'boolean') {
            return res.status(400).json({
                message: 'isAdmin must be a boolean.',
            });
        }

        //Check if user exists
        const user = await userModel.findById(userID) // FInd user
        if (!user) {
            res.status(404).json({ messaage: "User not found" })
        }
        if (user._id.equals(req.user._id)) {
            return res.status(403).json({ message: 'You cannot edit your own account here.' });
        }



        if (typeof isAdmin === 'boolean') {
            const isCurrentlyAdmin = user.role === 'admin';

            if (isAdmin && !isCurrentlyAdmin) {
                // ── User → Admin ───────────────────────────────────

                user.shop = null;   // admins have no shop
                user.role = 'admin';

            } else if (!isAdmin && isCurrentlyAdmin) {
                // ── Admin → User ───────────────────────────────────

                if (!shop || !mongoose.Types.ObjectId.isValid(shop)) {
                    return res.status(400).json({
                        message: 'A shop must be assigned for a user',
                    });
                }

                const shopExists = await shopModel.findById(shop);
                if (!shopExists) {
                    return res.status(404).json({ message: 'Assigned shop not found.' });
                }

                user.shop = shop;
                user.role = 'user';

            } else if (!isAdmin && !isCurrentlyAdmin) {
                // ── User → User (just updating their shop) ─────────
                if (shop && mongoose.Types.ObjectId.isValid(shop)) {
                    const shopExists = await shopModel.findById(shop);
                    if (!shopExists) {
                        return res.status(404).json({ message: 'Assigned shop not found.' });
                    }
                    user.shop = shop;
                } else {
                    return res.status(400).json({
                        message: 'A shop must be assigned for a user',
                    });
                }
            }
            // isAdmin && isCurrentlyAdmin → already an admin, no shop logic needed
        }



        // ── Duplicate email check ────────────────────────────────────────────────
        if (email) {
            const userEmail = email.toLowerCase().trim();
            const emailTaken = await userModel.findOne({
                userEmail,
                _id: { $ne: userID },
            });

            if (emailTaken) {
                return res.status(409).json({
                    message: "Email is already in use by another account",
                });
            }

            user.email = userEmail;
        }
        if (name) user.name = name;

        console.log("Fouth")
        await user.save();




        res.status(201).json({
            message: "User updated successfully",
        });
    } catch (error) {
        res.status(500).json({ message: "Server error. Please try again." });
    }


}


// Edit User (Admin Only)

export async function disableUser(req, res) {

    try {
        const { userID } = req.params

        const userToDisable = await userModel.findById(userID);

        if (!userToDisable) {
            return res.status(404).json({
                message: "User not found",
            });
        }


        // Prevent admin from disabling themselves
        if (userToDisable._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                message: "You cannot disable your own account"
            });
        }


        //if user to disable is not active 

        if (!userToDisable.isActive) {
            return res.status(400).json({
                success: false,
                message: "User is already disabled",
            });
        }

        userToDisable.isActive = false;

        await userToDisable.save();

        res.status(200).json({
            message: "User disabled successfully",
        });



    } catch (error) {
        res.status(500).json({
            message: error.message,
        });

    }


}





export async function activateUser(req, res) {
    try {
        // et the iD of the usr to decativate
        const { userID } = req.params

        const user = await userModel.findById(userID)
        if (!user) {
            return res.status(404).json({ message: "User Not Found" })
        }

        if (user.isActive) {
            return res.status(400).json({ message: "User is active" })
        }

        user.isActive = true
        await user.save()
        return res.status(200).json({
            message: "User activated successfully",

        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }

}


export async function changeUserPassword(req, res) {
    try {
        //Get user ID
        const { userID } = req.params
        const { newPassword } = req.body


        if (!newPassword) {
            return res.status(400).json({ messaage: "Provide new password" })
        }

        //Check if user exist

        const user = await userModel.findById(userID).select('password mustChangePassword') // This selects only the user id and password property. If you do ("+password"), it only includes password without ignoring the rests
        console.log("User s ", user)

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }


        // Prevent setting the same password
        const isSamePassword = await user.matchPassword(newPassword);
        console.log("Smae password ", isSamePassword)
        if (isSamePassword) {
            return res.status(400).json({
                message: "New password cannot be the same as the current password.",
            });
        }

        // Update password (pre-save hook will hash it)
        user.password = newPassword
        user.mustChangePassword = true;

        await user.save()

        return res.status(200).json({
            message: "Password changed successfully.",
        });



    } catch (error) {
        return res.status(500).json({
            message: "Internal server error.",
        });

    }
}
















//Chnage user password (Check Well o)

export async function updateUserPassword(req, res) {

    try {
        const { id } = req.params;
        const { firstName, lastName, email, shop, isAdmin } = req.body;  // Chnage firstName and LastName to fullName

        // Find user
        const user = await userModel.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }


        if (email && email !== user.email) {
            const existingUser = await userModel.findOne({
                email,
                _id: { $ne: id },
            });

            if (existingUser) {
                return res.status(409).json({
                    message: "Email already exists.",
                });
            }
        }

        if (shop) {
            const shopExists = await shopModel.findById(shop);

            if (!shopExists) {
                return res.status(404).json({
                    message: "Selected shop does not exist.",
                });
            }
        }

        // Update fields
        user.name = firstName ?? user.firstName;
        user.email = email ?? user.email;
        user.shop = shop ?? user.shop;



    } catch (error) {

    }
}

