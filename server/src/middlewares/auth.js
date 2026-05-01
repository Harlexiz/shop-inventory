// middleware/auth.js
import jwt from 'jsonwebtoken';
import { userModel } from '../models/userModel.js';

// Protect routes
export const protect = async (req, res, next) => {
 
  try {
    let token;

    // Get token from cookie
    if (req.cookies.token) {
      token = req.cookies.token;
      
    }

    // Check if token exists

    
    if (!token) {
      console.log("No tolken")
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route',
      });
    }

    try {
      
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

      // Get user from token
      req.user = await userModel.findById(decoded.id).populate("shop");
      console.log(req.user)
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'User not found',
        });
      }
       
      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route',
      });
    }
 

} catch (error) {
   
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

