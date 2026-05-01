import React from 'react'
import { useForm } from 'react-hook-form'
import { useAddProduct } from '../../../hooks/productHooks'

import { useAuthContext } from '../../../context/AuthContext'



export default function AddProduct() {

    const { register, formState: { errors }, handleSubmit, reset } = useForm({
        mode: "all"
    })
    const {currentShop} = useAuthContext()

    const {addProduct, addProductPending} = useAddProduct({currentShop: currentShop?._id})

    // Submit New Product form
    const submitProduct = (formData) => {
        console.log(formData)
        addProduct(formData)
    }
    return (
        <div>
            <h1 className='text-xl font-semibold'> Add Product</h1>
            <p className='text-sm'>Fill in the details below to add a new product to your inventory.</p>


            {/*Product Form */}

            <div className=' mt-10  max-w-225'>

                <form className='' onSubmit={handleSubmit(submitProduct)}>

                    {/* Product Name*/}
                    <div className='mb-4'>
                        <label htmlFor="pName" className='block font-semibold text-xs md:text-sm mb-1 cursor-pointer w-fit'>Product Name</label>
                        <input type="text" id='pName' placeholder='e.g Wireless Keyboard'
                            className={`border ${errors.productName ? 'border-red-400 ' : ' border-gray-300'} block w-full px-4 py-2 rounded-md outline-0 text-sm`}
                            {...register('productName', {
                                required: "Product name is required",
                                minLength: { value: 2, message: "Name must be at least 2 characters" },
                            })}
                        />

                        {errors.productName && <p className='text-[0.6rem] text-red-600'>{errors.productName.message}</p>}
                    </div>

                    {/* Price and Quantity*/}
                    <div className='flex w-full  justify-between gap-4 mb-4'>

                        {/*Price */}
                        <div className='flex-1'>
                            <label htmlFor="price" className='block font-semibold text-xs md:text-sm mb-1 cursor-pointer w-fit'>Price</label>
                            <input type="number" id='price' placeholder='N 0.00' min="0" step="0.01"
                                className={`border ${errors.unitPrice ? 'border-red-400' : 'border-gray-300'}  block w-full px-4 py-2 rounded-md outline-0 text-sm`}
                                {...register('unitPrice', {
                                    required: "Enter unit price",
                                    min: { value: 0, message: "Price cannot be negative" },
                                })}
                            />

                            {errors.unitPrice && <p className='text-[0.6rem] text-red-600'>{errors.unitPrice.message}</p>}
                        </div>

                        {/*Quantity */}

                        <div className='flex-1'>
                            <label htmlFor="quantity" className='block font-semibold text-xs md:text-sm  mb-1 cursor-pointer w-fit'>Quantity</label>
                            <input type="number" id='quantity' placeholder='0' min="0" step={1}
                                className={`border ${errors.quantity ? 'border-red-400' : 'border-gray-300'}  block w-full px-4 py-2 rounded-md outline-0 text-sm`}
                                {...register('quantity', {
                                    required: "Quantity is required",
                                    min: { value: 1, message: "Minimum quantity is 1" },
                                })}
                            />

                            {errors.quantity && <p className='text-[0.6rem] text-red-600'>{errors.quantity.message}</p>}
                        </div>

                    </div>

                    {/* Low Stock Threshold*/}
                    <div className='mb-4'>
                        <label htmlFor="lowstock" className='block font-semibold text-xs md:text-sm mb-1 cursor-pointer w-fit'>Low Stock Threshold <span className='font-normal text-gray-400'>- alert when quantity falls below this</span></label>
                        <input type="number" id='lowstock' placeholder='e.g 10' min="1" step="1"
                            className={`border ${errors.lowstockThreshold ? 'border-red-400' : 'border-gray-300'}  block w-full px-4 py-2 rounded-md outline-0 text-sm`}
                            {...register('lowstockThreshold', {
                                required: "Threshold is required",
                                min: { value: 1, message: "Minimum Threshold is 1" },

                            })}
                        />

                        {errors.lowstockThreshold && <p className='text-[0.6rem] text-red-600'>{errors.lowstockThreshold.message}</p>}
                    </div>




                    {/* Category and Supplier*/}
                    <div className='flex w-full  justify-between gap-4 mb-4'>

                        {/*Category */}
                        <div className='flex-1'>
                            <label className='block font-semibold text-xs md:text-sm mb-1 cursor-pointer w-fit'>Category</label>
                            <select {...register("category", {
                                required: "Select product category"
                            })}
                                className={`border ${errors.lowStockThreshold ? 'border-red-400' : 'border-gray-300'}  block w-full px-4 py-2 rounded-md outline-0 text-sm`}>
                                <option value="">Select Category</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Clothing">Clothing</option>
                                <option value="Food">Food</option>
                            </select>

                            {errors.category && <p className='text-[0.6rem] text-red-600'>{errors.category.message}</p>}
                        </div>

                        {/*Supplier */}

                        <div className='flex-1'>
                            <label htmlFor="supplier" className='block font-semibold text-xs md:text-sm mb-1 cursor-pointer w-fit'>Supplier</label>
                            <input type="text" id='supplier' placeholder='e.g Acme Supplier Ltd'
                                className={`border ${errors.supplier ? 'border-red-400' : 'border-gray-300'}  block w-full px-4 py-2 rounded-md outline-0 text-sm`}
                                {...register('supplier', {
                                    required: "Supplier name is required"
                                })}
                            />

                            {errors.supplier && <p className='text-[0.6rem] text-red-600'>{errors.supplier.message}</p>}
                        </div>

                    </div>



                    <button className={`mt-6 text-sm bg-blue-500 text-white px-4 py-2 rounded-md shadow-md block cursor-pointer ${addProductPending ? 'cursor-not-allowed': ''}`}
                        disabled = {addProductPending}
            
                    >
                       {addProductPending ? 'Adding...': "Add Product"}
                    </button>


                </form>

            </div>
        </div>
    )
}
