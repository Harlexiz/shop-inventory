// routes/authRoutes.js
import express from 'express';
import { activateUser, changeUserPassword, disableUser, editUSer, getAllUsers, getCurrentUser, getUsersStats, login, logout, registerUser, resetUserPassword, updatePassword, updateUsernameAndEmail } from '../controllers/userController.js';
import { protect } from '../middlewares/auth.js';
import { setShop } from '../middlewares/setShop.js'
import { isAdmin } from '../middlewares/isAdmin.js'

const authRouter = express.Router();

// PUBLIC ROUTES


// @desc    Login user
// @route   POST /api/auth/login
// @access  Public

authRouter.post('/login', login);



// PROTECTED ROUTES

// @desc    Register user
// @route   POST /api/auth/register
// @access  Private (Admin Only)
authRouter.post('/register', protect, isAdmin, registerUser);


// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
authRouter.post('/logout', logout);


// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private

authRouter.get('/me', protect, getCurrentUser);


//@desc Get all users
//@route GET /api/auth/users
//@accesss Private

authRouter.get('/users', protect, isAdmin, getAllUsers)

//@desc Get Users stats
//@route GET /api/auth/stats
//@accesss Private

authRouter.get('/stats', protect, isAdmin, getUsersStats)


//@desc Update User Name and Email
//@route PATCH /api/auth/update-user
//@access Private

authRouter.patch('/update-user', protect, updateUsernameAndEmail)


//@desc Update user password
//@route PATCH /api/auth/update-password
//@access Private

authRouter.patch('/update-password', protect, updatePassword);


//@desc Change Password on Login
//@route PATCH /api/auth/change-password
//@access Private

authRouter.patch('/change-password', protect, resetUserPassword)

//@desc Disable user
//@route PATCH /api/auth/disable-user
//@access Private

authRouter.patch('/disable-user/:userID', protect, isAdmin, disableUser)

//@desc Activate user
//@route PATCH /api/auth/activate-user
//@access Private

authRouter.patch('/activate-user/:userID', protect, isAdmin, activateUser)


//@desc Activate user
//@route PATCH /api/auth/user-password/:Id
//@access Private

authRouter.patch('/user-password/:userID', protect, isAdmin, changeUserPassword)



//@desc Update user
//@route PATCH /api/auth/updating-user/:userIF
//@access Private

authRouter.patch('/updating-user/:userID', protect, isAdmin, editUSer)


export default authRouter