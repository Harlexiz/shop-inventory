import express from 'express'
import { protect } from '../middlewares/auth.js'
import { setShop } from '../middlewares/setShop.js'
import { addProduct, getAllProducts, searchProducts } from '../controllers/productController.js'

const productRouter = express.Router()





//@method POST
// @desc Add product
//@access Private 

productRouter.post('/add-product', protect, setShop, addProduct)

//@method GET
//@desc Get all products in a shop
//@access Private
productRouter.get('/all', protect, setShop, getAllProducts)



//@method GET api/product/search
// @desc Add product
//@access Private 

productRouter.get('/search', protect, setShop, searchProducts)

export default productRouter