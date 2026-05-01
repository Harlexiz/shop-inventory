import express from 'express'
import { protect } from '../middlewares/auth.js'
import { isAdmin } from '../middlewares/isAdmin.js'
import { createShop, getAllShops } from '../controllers/shopController.js'
import { setShop } from '../middlewares/setShop.js'
import { getStats } from '../controllers/userController.js'

const shopRouter = express.Router()



//@method POST
//@desc create a new shop
//@access Private (Only admins can create shop)

shopRouter.post('/create-shop', protect, isAdmin, createShop)


 //@desc Get Stats
 //@route GET /api/auth/get-stats
 //@access Private

 shopRouter.get('/get-stats/:shopId', protect, setShop, getStats);

 //@desc Fetch all shops
 //@desc Admin fetches all shops
 //@access Private( Admin Only)

 shopRouter.get('/get-shops', protect, isAdmin, getAllShops);





export default shopRouter