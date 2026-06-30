import React from 'react'
import { createPortal } from 'react-dom'
import { useForm } from 'react-hook-form'
import { useEditProduct } from '../../../hooks/productHooks.js';


const CATEGORIES = [
     "Electronics", "Clothing",
    "Beauty", "Home", "Groceries"
];


export default function EditProductModal({ product, onClose, currentShop }) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            productName: product.productName,
            unitPrice: product.unitPrice,
            category: product.category,
            lowstockThreshold: product.lowstockThreshold,
        },
    });


    const { mutate, isPending } = useEditProduct({ currentShop })

    // Submit updated data
    const submitUpdatedData = (data) => {
        console.log("Updated product:", data);
       
        mutate({
            productID: product._id,
            formData: data
        }, {
            onSettled:()=>{
                onClose()
            }
        })
       

    };
    return createPortal(
        <div className='fixed inset-0 bg-black/50 z-100 flex items-center justify-center p-4'>
            <div className=' bg-white p-4 rounded-2xl w-full max-w-120'>

                <div className='flex justify-between mb-8'>
                    <div>
                        <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 1, textTransform: "uppercase", marginBottom: 2 }}>Edit Stock</p>
                        <h2 style={{ fontSize: 17, fontWeight: 700, color: "#0f172a" }}>{product.productName}</h2>
                        <p style={{ fontSize: 13, color: "#94a3b8", marginTop: 2 }}>
                            Current stock: <strong style={{ color: product.quantity <= product.lowStockThreshold ? "#dc2626" : "#0f172a" }}>{product.quantity} units</strong>
                            <span style={{ margin: "0 8px", color: "#e2e8f0" }}>·</span>
                            Threshold: <strong style={{ color: "#0f172a" }}>{product.lowstockThreshold}</strong>
                        </p>
                    </div>
                    <button onClick={onClose} style={{ background: "#f8fafc", border: "none", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: 16, color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
                </div>


                <form onSubmit={handleSubmit(submitUpdatedData)}>

                    <div style={{ marginBottom: 20 }}>
                        <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Product Name</p>
                        <input
                            style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 12, fontFamily: "inherit", color: "#0f172a", outline: "none", transition: "border-color 0.15s" }}
                            {...register("productName", { required: "Product name is required." })}
                            placeholder="e.g. Indomie Noodles"
                        />
                        {errors.productName && <p className='text-[0.6rem] text-red-600'>{errors.productName.message}</p>}
                    </div>

                    <div style={{ marginBottom: 20 }}>
                        <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Unit Price</p>
                        <input
                            style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 12, fontFamily: "inherit", color: "#0f172a", outline: "none", transition: "border-color 0.15s" }}
                            type="number"
                            step="0.01"
                            {...register("unitPrice", { required: "Unit price is required.", min: 0 })}
                            placeholder="0.00"
                        />
                        {errors.unitPrice && <p className='text-[0.6rem] text-red-600'>{errors.unitPrice.message}</p>}
                    </div>

                    <div style={{ marginBottom: 20 }}>
                        <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Category</p>
                        <select style={{ fontSize: 12, width: "100%", border: "1.5px solid #e2e8f0" }}
                            {...register("category", { required: "Please select a category." })}>
                            <option value="">Select a category</option>
                            {CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                        {errors.category && <p className='text-[0.6rem] text-red-600'>{errors.category.message}</p>}
                    </div>

                    <div>
                        <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Lowstock Threshold</p>
                        <input
                            style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 12, fontFamily: "inherit", color: "#0f172a", outline: "none", transition: "border-color 0.15s" }}
                            type="number"
                            {...register("lowstockThreshold", { required: "Low stock threshold is required.", min: 0 })}
                            placeholder="e.g. 5"
                        />
                        {errors.lowstockThreshold && <p className='text-[0.6rem] text-red-600'>{errors.lowstockThreshold.message}</p>}
                    </div>

                    <button type="submit" disabled={isPending}
                    style={{
                        flex: 2, padding: "11px", borderRadius: 10, border: "none",

                        color: "#fff", fontSize: 13, fontWeight: 600, fontFamily: "inherit", transition: "background 0.2s"
                    }} className={`bg-blue-500 mt-4 ${isPending ? 'cursor-not-allowed' :'cursor-pointer'}`}>
                        {isPending ? 'Saving changes..': 'Save Changes'}
                        </button>
                </form>
            </div>
        </div>,
        document.body


    )
}





