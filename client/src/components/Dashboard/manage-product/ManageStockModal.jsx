import React from 'react'
import { useState } from 'react';
import { useManageStock} from '../../../hooks/stockHooks.js';
import {createPortal} from 'react-dom'
import { useShopContext } from '../../../context/ShopContext.jsx';

const actions = [
    { type: "sale", label: "Sale", color: "#dc2626", bg: "#fef2f2", border: "#fecaca", effect: "decrease" },
    { type: "restock", label: "Restock", color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0", effect: "increase" },
    { type: "damage", label: "Damage", color: "#d97706", bg: "#fffbeb", border: "#fde68a", effect: "decrease" },
    // { type: "others", label: "Others", color: "#7c3aed", bg: "#faf5ff", border: "#ddd6fe", effect: "both" },
];




export default function ManageStockModal({ product, onClose }) {
    console.log("Managing stock modal")
    // Stock Action
    const [actionType, setActionType] = useState("sale");
    const [quantity, setQuantity] = useState("");
    const [note, setNote] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);


    

    
    const { currentShop } = useShopContext()
    
    const {manageStock, manageStockPending} = useManageStock({currentShop: currentShop?._id, productId: product._id})

    const getPreview = () => {
        const qty = parseInt(quantity);
        if (!qty || qty <= 0) {
            return null;
        }

        if (actionType === "sale" || actionType === "damage") {
            return product.quantity - qty;
        }
        if (actionType === "restock") {
            return product.quantity + qty;
        }


        return null;
    };

    const preview = getPreview();



    // Select action
    const selectAction = (actType) => {
        console.log("Action selected")
        setActionType(actType)
        if (actionType !== actType) {
            setError("")

        }

    }
    //Submit action to backend
    const submitAction = () => {
        if (!quantity) {
            setError("Please provide quantity")
            return
        }
        const formData = {
            action: actionType,
            quantity,
            note
        }
        console.log(formData)

        manageStock(formData , {
            onSettled: ()=>{
                onClose();
            }
        })


    }


    // Active Configuration
    const activeCfg = actions.find((action) => action.type === actionType);
    return createPortal (
        <div style={{ position: "fixed", inset: 0, background: "rgba(15,15,15,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}
            onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 480, boxShadow: "0 24px 64px rgba(0,0,0,0.15)", overflow: "hidden" }}>

                {/* Modal Header */}
                <div style={{ padding: "20px 24px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                        <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 1, textTransform: "uppercase", marginBottom: 2 }}>Manage Stock</p>
                        <h2 style={{ fontSize: 17, fontWeight: 700, color: "#0f172a" }}>{product.productName}</h2>
                        <p style={{ fontSize: 13, color: "#94a3b8", marginTop: 2 }}>
                            Current stock: <strong style={{ color: product.quantity <= product.lowStockThreshold ? "#dc2626" : "#0f172a" }}>{product.quantity} units</strong>
                            <span style={{ margin: "0 8px", color: "#e2e8f0" }}>·</span>
                            Threshold: <strong style={{ color: "#0f172a" }}>{product.lowstockThreshold}</strong>
                        </p>
                    </div>
                    <button onClick={onClose} style={{ background: "#f8fafc", border: "none", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: 16, color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
                </div>

                <div style={{ padding: "24px" }}>

                    {/* Action Type Tabs */}
                    <div style={{ marginBottom: 20 }} className='' >
                        <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Action Type</p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }} className=''>
                            {actions.map((action) => (
                                <button key={action.type} onClick={() => selectAction(action.type)} style={{
                                    padding: "8px 4px", borderRadius: 8, border: `1.5px solid ${actionType === action.type ? action.color : "#e2e8f0"}`,
                                    background: actionType === action.type ? action.bg : "#fff", color: actionType === action.type ? action.color : "#64748b",
                                    fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", fontFamily: "inherit"
                                }}>
                                    {action.label}
                                </button>
                            ))}
                        </div>
                    </div>


                    {/* Quantity */}
                    <div style={{ marginBottom: 20 }}>

                        <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Quantity</p>
                        <input
                            type="number" min="1"
                            value={quantity}
                            onChange={(e) => { setQuantity(e.target.value); setError(""); }}
                            placeholder="Enter quantity..."
                            style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 14, fontFamily: "inherit", color: "#0f172a", outline: "none", transition: "border-color 0.15s" }}
                            onFocus={(e) => e.target.style.borderColor = activeCfg.color}
                            onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
                        />

                        {/* Stock preview */}
                        {preview !== null && (
                            <div className=''
                                style={{ marginTop: 10, padding: "10px 14px", borderRadius: 10, background: "#f8fafc", border: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <span style={{ fontSize: 12, color: "#94a3b8" }}>Stock after movement</span>
                                <span style={{ fontSize: 16, fontWeight: 700, color: preview < 0 ? "#dc2626" : preview === 0 ? "#d97706" : activeCfg.color }}>
                                    {preview < 0 ? "⚠ " : ""}{preview} units
                                </span>
                            </div>
                        )}
                    </div>


                    {/* Note */}
                    <div style={{ marginBottom: 20 }}>
                        <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>
                            Note <span style={{ fontWeight: 400, textTransform: "none", fontSize: 11, letterSpacing: 0 }}>(optional)</span>
                        </p>
                        <input
                            type="text" value={note} onChange={(e) => setNote(e.target.value)}
                            placeholder={
                                actionType === "restock" ? "e.g. Supplier delivery #204" :
                                    actionType === "damage" ? "e.g. Water damage in storage" :
                                        actionType === "sale" ? "e.g. Walk-in customer" : "e.g. Stock count correction"
                            }
                            style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 13, fontFamily: "inherit", color: "#0f172a", outline: "none" }}
                        />
                    </div>

                    {error && (
                        <div style={{ padding: "10px 14px", borderRadius: 8, background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626", fontSize: 13, marginBottom: 16 }}>
                            ⚠ {error}
                        </div>
                    )}


                    {/* Trigger Action */}
                    <div style={{ display: "flex", gap: 10 }}>
                        <button onClick={onClose} style={{ flex: 1, padding: "11px", borderRadius: 10, border: "1.5px solid #e2e8f0", background: "#fff", color: "#64748b", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                            Cancel
                        </button>
                        <button onClick={submitAction}

                            style={{
                                flex: 2, padding: "11px", borderRadius: 10, border: "none",
                                background: success ? "#16a34a" : activeCfg.color,
                                color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", transition: "background 0.2s"
                            }}>
                            {manageStockPending ? `Recording ${activeCfg.label} `: `Record ${activeCfg.label}`}
                        </button>
                    </div>

                </div>
            </div>
        </div>, document.body
    );
}


