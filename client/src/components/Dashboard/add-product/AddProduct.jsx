import React from 'react'
import { useForm } from 'react-hook-form'
import { useAddProduct } from '../../../hooks/productHooks'
import { useShopContext } from '../../../context/ShopContext'



export default function AddProduct() {

    const { register, formState: { errors }, handleSubmit, reset } = useForm({
        mode: "all"
    })
    const { currentShop } = useShopContext()

    const { addProduct, addProductPending } = useAddProduct({ currentShop: currentShop?._id })

    // Submit New Product form
    const submitProduct = (formData) => {
        console.log(formData)
        addProduct(formData, {
            onSuccess:()=>{
                //Navigate to My products
            }
        })
    }
    return (
        <div className='w-full max-w-2xl mx-auto'>

            <div className='bg-white shadow-xl border border-slate-200 rounded-3xl p-6 md:p-4'>
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                        📦
                    </div>

                    <h1 className="text-2xl font-bold text-slate-800">
                        Add New Product 
                    </h1>

                    <p className="text-slate-500 mt-2 text-sm">
                        Fill in the details below to add a product to inventory.
                    </p>
                </div>
                
                {/*Form */}

                <form onSubmit={handleSubmit(submitProduct)}>
                    {/* Product Name */}
                    <div className='mb-4'>
                        <label className="block mb-2 text-sm font-medium text-slate-700">
                            Product Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter product name"
                            className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.productName ? 'border-red-600' : 'border-slate-300'}`}
                            {...register("productName", {
                                required: "Product name is required",
                                minLength: { value: 2, message: "Name must be at least 2 characters" },
                            })}
                        />

                        {errors.productName && (
                            <p className="text-red-500 text-[0.6rem] mt-1">
                                {errors.productName.message}
                            </p>
                        )}
                    </div>

                    {/* Price and Quantity*/}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">
                                Unit Price
                            </label>

                            <input
                                type="number" min="1" step="0.01"
                                placeholder="0.00"
                                className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.unitPrice ? 'border-red-600' : 'border-slate-300'}`}
                                {...register("unitPrice", {
                                    required: "Price is required",
                                    valueAsNumber: true,
                                    min: { value: 1, message: "Price cannot be negative or zero" },
                                    
                                })}
                            />

                            {errors.unitPrice && (
                                <p className="text-red-500 text-[0.6rem] mt-1">
                                    {errors.unitPrice.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">
                                Quantity
                            </label>

                            <input
                                type="number"
                                placeholder="0" min="0" step={1}
                                className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.quantity ? 'border-red-600' : 'border-slate-300'}`}
                                {...register("quantity", {
                                    required: "Quantity is required",
                                    valueAsNumber: true,
                                    min: { value: 1, message: "Minimum quantity is 1" },
                                })}
                            />

                            {errors.quantity && (
                                <p className="text-red-500 text-[0.6rem] mt-1">
                                    {errors.quantity.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/*Low stock Threshold */}
                    <div className='mb-4'>
                        <label className="block mb-2 text-sm font-medium text-slate-700">
                            Low Stock Threshold
                        </label>

                        <input
                            type="number"
                            placeholder="10"
                            className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.lowstockThreshold ? 'border-red-600' : 'border-slate-300'}`}
                            {...register("lowstockThreshold", {
                                required: "Threshold is required",
                                valueAsNumber: true,
                                min: { value: 1, message: "Minimum Threshold is 1" },
                            })}
                        />

                        {errors.lowstockThreshold && (
                            <p className="text-red-500 text-[0.6rem] mt-1">
                                {errors.lowstockThreshold.message}
                            </p>
                        )}
                    </div>



                    {/* Categroy & Supplier*/}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                        {/*Category */}
                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">
                                Category
                            </label>

                            <select
                                className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.category ? 'border-red-600' : 'border-slate-300'}`}
                                {...register("category", {
                                    required: "Category is required",
                                })}
                            >
                                <option value="">Select Category</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Clothing">Clothing</option>
                                <option value="Beauty">Food</option>
                                <option value="Home">Home</option>
                                <option value="Groceries">Groceries</option>
                            </select>

                            {errors.category && (
                                <p className="text-red-500 text-[0.6rem] mt-1">
                                    {errors.category.message}
                                </p>
                            )}
                        </div>

                        {/*Supplier */}

                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">
                                Supplier
                            </label>

                            <input
                                type="text"
                                placeholder="Enter supplier name"
                                className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.supplier ? 'border-red-600' : 'border-slate-300'}`}
                                {...register("supplier", {
                                    required: "Supplier is required",
                                })}
                            />

                            {errors.supplier && (
                                <p className="text-red-500 text-[0.6rem] mt-1">
                                    {errors.supplier.message}
                                </p>
                            )}
                        </div>

                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={addProductPending}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-all disabled:opacity-70"
                    >
                        {addProductPending ? "Adding Product..." : "Add Product"}
                    </button>


                </form>

            </div>
        </div>
    )
}






