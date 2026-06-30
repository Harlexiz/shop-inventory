import React from 'react'



export default function StatsCard({ card }) {
    const { Icon, label, value, change,  iconBg, border, trendColor, trendBg } = card;




    return (

        <div
            className={`relative bg-white  min-h-30 p-4 rounded-2xl shadow-md overflow-hidden`}
        >
            {/* Content */}
            <div className="relative z-10">
                <p className="text-gray-500 text-sm">{label}</p>
                <h2 className="text-2xl font-bold">{value}</h2>
            </div>

            {/* Background Icon */}

            <Icon className={`absolute right-[10px] bottom-[20px] text-7xl ${iconBg} opacity-10`} />

        </div>
    );
}

