// routes/authRoutes.js
import express from 'express';
import { getCurrentUser, getStats, login, logout, refreshToken, register } from '../controllers/userController.js';
import { protect } from '../middlewares/auth.js';
import {setShop} from '../middlewares/setShop.js'
import {isAdmin} from '../middlewares/isAdmin.js'

const authRouter = express.Router();

// PUBLIC ROUTES

// @desc    Register user
// @route   POST /api/auth/register
// @access  Private (Admin Only)
authRouter.post('/register', protect, isAdmin ,register);


// @desc    Login user
// @route   POST /api/auth/login
// @access  Public

authRouter.post('/login', login);

// @desc    Refresh token
// @route   POST /api/auth/refresh
// @access  Public (with refresh token)


authRouter.post('/refresh', refreshToken);

// PROTECTED ROUTES


// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
authRouter.post('/logout', logout);


// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
// authRouter.get('/me', protect, setShop, getCurrentUser);
 authRouter.get('/me', protect, setShop, getCurrentUser);




 




// router.put('/update-password', protect, updatePassword);

export default authRouter;