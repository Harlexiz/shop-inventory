import { shopModel } from "../models/shopModel.js";
import { productModel } from "../models/productModel.js";
import mongoose from "mongoose";



// Create new Shop

export async function createShop(req, res) {
    try {

        // User must be Admin to create Shop
        const { name, location } = req.body;
        if (!name) {
            return res.status(404).json({ message: "Incomplete fields" })
        }

        const existingShop = await shopModel.findOne({ name: name.trim() });
        if (existingShop) {
            return res.status(409).json({ message: "A shop with this name already exists" });
        }

        const shop = await shopModel.create({ name: name.trim(), location, createdBy: req.user.name });
        res.status(201).json({ message: "Shop created successfully", shop });
    } catch (error) {
        return res.status(500).json({ message: "Server Error", error: error.message })
    }



}




//Get Shop Stats


export async function getStats(req, res) { // Midddleware will be protect and setShop

    try {
        console.log("We don dey get stats o....")
        const role = req.user.role

        // Get shopid from middleware
        const selectedShop = req.shopId




        const stats = await productModel.aggregate([
            {
                $match: { // Match products where shopId is the same as selectedShop
                    shopId: new mongoose.Types.ObjectId(selectedShop),
                    isDeleted: { $ne: true },

                }
            },
            {
                // Group matched results together
                $group: {
                    _id: null,
                    totalProducts: { $sum: 1 }, // For each product in the result, add 1. This helps to count the total products in that shop
                    totalUnits: { $sum: "$quantity" }, // Sum up the quantity for each product to get the total unit in stock
                    inventoryValue: { $sum: "$inventoryValue" }, // Get the total value of all the products in a stock
                    lowStockCount: {
                        $sum: {
                            $cond: [{ $lte: ["$quantity", "$lowstockThreshold"] }, 1, 0] // if product quantity is less than or equal to lowStockThreshold, add 1 else add 0
                        }
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    totalProducts: 1,
                    totalUnits: 1,
                    inventoryValue: 1,
                    lowStockCount: 1,
                }
            }

        ]);


        console.log("Stats", stats)
        // if shop has no products yet
        const result = stats[0] ?? {
            totalProducts: 0,
            totalUnits: 0,
            inventoryValue: 0,
            lowStockCount: 0,
        }

        return res.status(200).json({ message: "Stats fetched succesfully", data: result })
    } catch (error) {
        return res.status(500).json({ message: "Server Error", error: error.message })
    }
}






// Fetch All Shops

export async function getAllShops(req, res) {

    const allShops = await shopModel.find().sort({ createdAt: -1 })
    res.status(200).json({
        message: "Shop Fteched successfully",
        count: allShops.length,
        allShops,
    });
}