import mongoose from "mongoose";
import { productModel } from "../models/productModel.js";
import { stockModel } from "../models/stockModel.js";



//Add new Product

export async function addProduct(req, res) {

    try {
        //Get shopId from middleware
       
        const selectedShop = req.shopId
    

        //Get Products Variables
        const { productName, quantity, unitPrice, category, lowstockThreshold } = req.body;
        console.log(req.body)
        if (!productName || !quantity || !unitPrice || !category || !lowstockThreshold) {
            return res.status(401).json({ messaage: "Incomplete fields" })
        }
       
        //Proceed to create product and add to shop

        const inventoryValue = Number(unitPrice) * Number(quantity)

        const newProduct = new productModel({
            productName,
            category,
            shopId: selectedShop,
            quantity,
            lowstockThreshold,
            unitPrice,
            inventoryValue
        })

        await newProduct.save();


        // Save Action In stock history
        const newHistory = await stockModel.create({
            action: "new",
            quantity: newProduct.quantity,
            productId: newProduct._id,
            shopId: selectedShop,
            quantityBefore: 0,
            quantityAfter: newProduct.quantity,
            createdBy: req.user.name
        })

        return res.status(200).json({ messaage: "New Product added", newProduct })

    } catch (error) {
        return res.status(500).json({ messaage: "Server Error", error: error.messaage })
    }
}


// Delete Product

export async function deleteProduct(req, res) {
    // Middleware: protect, user must be admin
    try {

        // Get Product ID
        const { productID } = req.params


        const product = await productModel.findById(productID)
        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }
        // await product.deleteOne();

        product.isDeleted = true;
        product.deletedAt = new Date();
        product.deletedBy = req.user._id

        await product.save()
        // No neeed to add in stock history (My choice)

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
        });

    } catch (error) {
        return res.status(500).json({ message: "Server Error", error: error.message })
    }
}





//Get All products

export async function getAllProducts(req, res) {
    try {




        console.log("Fetching all products")
        //Get shopId from middleware
        const selectedShop = req.shopId

        const {
            search = "",
            category,
            stock,
            sort
        } = req.query;


        const page = parseInt(req.query.page)
        const limit = 5
        const skip = (page - 1) * limit

        // Build Query
        const query = {
            shopId: selectedShop,
            isDeleted: false // enusres we dont fetch products that have been deleted.
        };


        if (search) {
            query.productName = { $regex: search, $options: "i" };
        }

        // Filters

        if (category) {
            query.category = category
        }

        if (stock === "in") { // If stock is in, check for product whose qty is greater than it's low stock threshold
            query.$expr = {
                $gt: ["$quantity", "$lowstockThreshold"],
            };
        }

        if (stock === "low") {
            query.$expr = {
                $and: [
                    { $gt: ["$quantity", 0] },
                    { $lte: ["$quantity", "$lowstockThreshold"] },
                ],
            };
        }

        if (stock === "out") {
            query.quantity = 0;
        }




        //Sort Options
        let sortOption; // default = latest

        switch (sort) {
            case "price_asc":
                sortOption = { unitPrice: 1, _id: -1 }; // Lowest to highest
                break;

            case "price_desc":
                sortOption = { unitPrice: -1, _id: -1 };
                break;

            case "latest":
                sortOption = { createdAt: -1, _id: -1 };
                break;

            case "oldest":
                sortOption = { createdAt: 1, _id: -1 };
                break;

            case "qty_desc":
                sortOption = { quantity: -1, _id: -1 };
                break;

            case "qty_asc":
                sortOption = { quantity: 1, _id: -1 };
                break;

            default:
                sortOption = { createdAt: -1, _id: -1 };
        }




        const totalProducts = await productModel.countDocuments(query)
        const products = await productModel.find(query).sort(sortOption).skip(skip).limit(limit);
        if (!products) {
            return res.status(404).json({ messaage: "Products not found" })
        }


        // Calculate total pages
        const totalPages = Math.ceil(totalProducts / limit)
        if (page > totalPages) {
            page = 1;
        }



        return res.status(200).json({
            message: "Products fetched succesfully", data: products,
            pagination: {
                totalProducts,
                page,
                limit,
                totalPages

            }
        })
    } catch (error) {
        return res.status(500).json({ message: "Server Error", error: error.message })
    }
}




// Edit Product

export async function editProduct(req, res) {
    try {

        //Receive Variables

        const { productName, unitPrice, lowstockThreshold, category } = req.body




        const { productID } = req.params

        if (!mongoose.Types.ObjectId.isValid(productID)) {
            return res.status(400).json({
                message: "Invalid product ID"
            })
        }

        const selectedShop = req.shopId

        const product = await productModel.findOne(
            {
                _id: productID,
                shopId: selectedShop
            }
        )

        if (!product) {
            return res.status(404).json({
                message: "Product not found or not authorized"
            })
        }

        const inventoryValue = Number(unitPrice) * Number(product.quantity)
        const updatedData = { productName, unitPrice, lowstockThreshold, category, inventoryValue }

        Object.assign(product, updatedData)
        await product.save()

        return res.status(204).json({ message: "Product updated successfully" })

    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ messaage: "Server Error", error: error.message })
    }


}

