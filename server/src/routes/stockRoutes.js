import express from 'express'
import { protect } from '../middlewares/auth.js'
import { setShop } from '../middlewares/setShop.js'
import { getChartData, getRecentActivity, getShopHistory, manageStock } from '../controllers/stockController.js'

const stockRouter = express.Router()





//@method POST
// @desc // Manage stock
//@access Private 

stockRouter.post('/manage-stock/:productId', protect, setShop, manageStock)


//@method GET
//@desc // Get recent activities
//@access Provate

stockRouter.get('/recent-activities', protect, setShop, getRecentActivity)



// @mehthod GET
//@desc // Get Stock history
//@acces Private

stockRouter.get('/stock-history', protect, setShop, getShopHistory)


//@Method GET
//@desc // Get Chart results
// @access Private

stockRouter.get('/get-charts', protect, setShop, getChartData)

export default stockRouter