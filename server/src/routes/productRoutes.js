import express from 'express'
import { protect } from '../middlewares/auth.js'
import { setShop } from '../middlewares/setShop.js'
import { addProduct, deleteProduct, editProduct, getAllProducts } from '../controllers/productController.js'
import { isAdmin } from '../middlewares/isAdmin.js'

const productRouter = express.Router()





//@method POST
// @desc Add product
//@access Private 

productRouter.post('/add-product', protect, setShop, addProduct)

//@method GET
//@desc Get all products in a shop
//@access Private
productRouter.get('/all', protect, setShop, getAllProducts)





//@mehthod PUT api/products/
//@desc Edit product
//@access Private

productRouter.patch('/:productID', protect, setShop,  editProduct)

//@mehthod DELETE api/products/
//@desc Delete product
//@access Private

productRouter.delete('/:productID', protect, isAdmin, deleteProduct)




export default productRouter