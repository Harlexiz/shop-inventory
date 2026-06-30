// middleware/auth.js
import jwt from 'jsonwebtoken';
import { userModel } from '../models/userModel.js';

// Protect routes
export const protect = async (req, res, next) => {

  console.log("Request MEthod ", req.method)
  console.log("Path ", req.originalUrl)

  try {
    let token;

    // Get token from cookie
    if (req.cookies.token) {
      token = req.cookies.token;

    }

    // Check if token exists


    if (!token) {

      return res.status(401).json({
       
        message: 'Not authorized to access this route',
      });
    }


    console.log("Token Recieved")

    try {



      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

      // Get user from token
      req.user = await userModel.findById(decoded.id).select("+password").populate("shop");
  

      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'User not found',
        });
      }


      if (!req.user.isActive) {
        console.log("Usr Account ti lo o")
        return res.status(403).json({
          message: "Account is disabled",
        });
      }

      console.log("Protect Stage Passed")

      next();

    } catch (error) {
      return res.status(401).json({
      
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

