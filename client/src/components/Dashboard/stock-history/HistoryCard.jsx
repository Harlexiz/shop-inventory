import React from 'react'
import { HiArrowUp, HiArrowDown, HiExclamation, HiSparkles, HiShoppingCart } from "react-icons/hi";
import { formatDate } from '../../../utils/formatTime.js'
import { MdOutlineInventory2 } from "react-icons/md";      // restock
import { BsBoxSeam } from "react-icons/bs";                 // new
import { AiOutlineShoppingCart } from "react-icons/ai";     // sale
import { RiErrorWarningLine } from "react-icons/ri";   


const ACTION_CONFIG = {
    restock: { color: "#16a34a", darkColor: "#14532d", bg: "#f0fdf4", borderColor: "#bbf7d0", sign: "+", icon: <MdOutlineInventory2 /> },
    new: { color: "#2563eb", darkColor: "#1e3a8a", bg: "#eff6ff", borderColor: "#bfdbfe", sign: "+", icon: <BsBoxSeam />  },
    sale: { color: "#dc2626", darkColor: "#7f1d1d", bg: "#fef2f2", borderColor: "#fecaca", sign: "−", icon: <AiOutlineShoppingCart />  },
    damage: { color: "#d97706", darkColor: "#a67907", bg: "#fffbeb", borderColor: "#fde68a", sign: "−", icon: <RiErrorWarningLine /> },
};

export default function HistoryCard({ item }) {
    const config = ACTION_CONFIG[item.action];

    return (
        <div
            className="flex items-center gap-3 rounded-xl p-3.5 border-2 h-30"
            style={{ background: config.bg, borderColor: config.borderColor }}
        >
            {/* Icon */}
            <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 text-white" style={{ background: config.darkColor }}>
                {config.icon}
            </div>

            {/* Body */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="text-sm font-medium truncate" style={{ color: config.darkColor }}>
                        {item.productId.productName}
                    </p>
                    <span className="text-sm font-medium tabular-nums shrink-0" style={{ color: config.color }}>
                        {config.sign}{item.quantity} units
                    </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <p className="text-xs" style={{ color: config.color }}>
                        <span className='block mb-2'>{item.createdBy}</span>
                        {formatDate(item.createdAt)}
                    </p>
                    <span
                        className="text-[11px] font-medium px-2 py-0.5 rounded-full shrink-0 capitalize border text-white"
                        style={{ background: config.darkColor }}
                    >
                        {item.action}
                    </span>
                </div>
            </div>
        </div>
    );
}







