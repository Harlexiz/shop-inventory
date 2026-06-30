import React from 'react'
import StockBadge from '../../../utils/StockBadge'
import { FaPenSquare, FaTrash } from 'react-icons/fa'
import fmt from '../../../utils/fmt.js'

export default function ProductTable({productData, setManagingProduct, setEditingProduct, setDeleteProduct, setDeleteID}) {
    return (

        <table style={{ width: "100%", borderCollapse: "collapse" }} >
            <thead>
                <tr style={{ background: "#f8fafc" }}>
                    {["Product", "Category", "Stock", "Unit Price", "Value", "Status", "Actions"].map((h) => (
                        <th key={h} style={{ padding: "11px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 0.8, textTransform: "uppercase", whiteSpace: "nowrap", borderBottom: "1px solid #f1f5f9" }}>
                            {h}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {productData?.length > 0 ? // Result has at least one product

                    (
                       productData?.map((product, i) => (
                            <tr key={product._id}>
                                {/*Product Name */}
                                <td style={{ padding: "14px 16px", borderBottom: i < productData?.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <span style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{product.productName}</span>
                                </td>

                                {/*Category */}
                                <td style={{ padding: "14px 16px", borderBottom: i < productData?.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <span style={{ fontSize: 13, color: "#64748b" }}>{product.category}</span>
                                </td>

                                {/*Stock */}
                                <td style={{ padding: "14px 16px", borderBottom: i < productData?.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <span style={{ fontSize: 14, fontWeight: 700, color: product.quantity === 0 ? "#dc2626" : product.quantity <= product.lowStockThreshold ? "#d97706" : "#0f172a", fontVariantNumeric: "tabular-nums" }}>
                                        {product.quantity}
                                    </span>
                                    <span style={{ fontSize: 12, color: "#94a3b8", marginLeft: 4 }}>units</span>
                                </td>

                                {/*Unit Price*/}
                                <td style={{ padding: "14px 16px", borderBottom: i < productData?.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <span style={{ fontSize: 13, color: "#64748b", fontVariantNumeric: "tabular-nums" }}>{fmt(product.unitPrice)}</span>
                                </td>

                                {/*Product Total Value */}
                                <td style={{ padding: "14px 16px", borderBottom: i < productData?.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <span style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", fontVariantNumeric: "tabular-nums" }}>{fmt(product.inventoryValue)}</span>
                                </td>

                                {/*Product Status */}
                                <td style={{ padding: "14px 16px", borderBottom: i < productData.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <StockBadge quantity={product.quantity} threshold={product.lowstockThreshold} />
                                </td>

                                {/*Actions */}
                                <td style={{ padding: "14px 16px", borderBottom: i < productData?.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <div style={{ display: "flex", gap: 8 }}>
                                        <button
                                            className="action-btn p-1 text-sm  rounded-sm cursor-pointer hover:bg-[#831515]"
                                            onClick={() => setManagingProduct(product)}
                                            style={{ background: "#eef2ff", color: "#6366f1", borderColor: "#c7d2fe" }}
                                        >
                                            Manage Stock
                                        </button>
                                        <button
                                          onClick={()=>setEditingProduct(product)}
                                            className="action-btn"
                                            style={{ background: "#fff", color: "#64748b", borderColor: "#e2e8f0" }}
                                        >
                                            <FaPenSquare />
                                        </button>
                                        <button className='cursor-pointer' onClick={()=>{
                                            setDeleteProduct(true),
                                            setDeleteID(product._id)
                                        }}>
                                            <FaTrash />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))

                    )
                    :

                    (
                        <tr>
                            <td colSpan={7} style={{ padding: "40px", textAlign: "center", color: "#94a3b8", fontSize: 14 }}>
                                No products found
                            </td>
                        </tr>
                    )

                }

            </tbody>
        </table>
    )

  
}
