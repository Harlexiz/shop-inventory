import { productModel } from "../models/productModel.js";
import { stockModel } from "../models/stockModel.js";




// Manage stock and add to history
export async function manageStock(req, res) {
    try {
        //Get user name
        const username = req.user.name
        const { action, quantity, note } = req.body;
        console.log(action, quantity, note)
        if (!action || !quantity) {
            return res.status(400).json({ message: "Action and quantity are required" })
        }
        // Get shop Id
        const selectedShop = req.shopId
        const productId = req.params.productId

        const product = await productModel.findOne({ shopId: selectedShop, _id: productId })

        if (!product) {
            return res.status(404).json({ message: "Product not found" })
        };

        const qtyToChange = parseInt(quantity);
        if (isNaN(qtyToChange) || qtyToChange <= 0) {
            return res.status(400).json({ message: 'Quantity must be a positive number' });
        }
        const quantityBeforeChange = product.quantity;
        let quantityAfterChange;
        if (action === "sale" || action === "damage") {
            if (product.quantity < qtyToChange) {
                return res.status(400).json({ message: "Specified quantity has exceeded current quantity" })
            }
            quantityAfterChange = quantityBeforeChange - qtyToChange;
        } else {
            quantityAfterChange = quantityBeforeChange + qtyToChange
        }


        //Update Product chnages
        product.quantity = quantityAfterChange

        // Recalculate inventory value
        product.inventoryValue = Number(product.unitPrice) * quantityAfterChange


        product.save()


        // Save Action to stock History
        const newHistory = await stockModel.create({
            action,
            quantity: qtyToChange,
            productId,
            shopId: selectedShop,
            quantityBefore: quantityBeforeChange,
            quantityAfter: quantityAfterChange,
            note,
            createdBy: username
        })

        return res.status(200).json({ message: "Stock Updated" });

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}


// Get Stock Recent Actitivies

export async function getRecentActivity(req, res) {
    try {
        // Get Shop from Middleware
        const selectedShop = req.shopId
        const recentActivities = await stockModel.find({ shopId: selectedShop }).limit(5).sort({ createdAt: -1 }).populate('productId', 'productName')
        return res.status(200).json({ message: " Fetched Recent Activities", data: recentActivities })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }

}


///Get Stock History

export async function getShopHistory(req, res) {
    try {
        const selectedShop = req.shopId
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.max(1, parseInt(req.query.limit) || 5);
        console.log("The limit is ", limit)
        const skip = (page - 1) * limit;

        const [totalStockHistory, myStocks] = await Promise.all([
            stockModel.countDocuments({ shopId: selectedShop }),
            stockModel.find({ shopId: selectedShop })
                .sort({ createdAt: -1 })          // newest first
                .skip(skip)
                .limit(limit).populate('productId', 'productName')
               
        ])
        res.status(200).json({
            data: myStocks,
            pagination:{
                page,
                limit,
                totalStockHistory,
                has_next: (skip + limit) < totalStockHistory  
            }
        })
    } catch (error) {
       return res.status(500).json({ message: error.message })
    }
}