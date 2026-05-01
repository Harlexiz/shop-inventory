import React from 'react'
import {
    HiOutlineCube,
    HiOutlineCollection,
    HiOutlineCurrencyDollar,
    HiOutlineExclamation,
    HiArrowNarrowUp,
    HiArrowNarrowDown,
    HiOutlineClock,
    HiChevronRight,
} from "react-icons/hi";

import { useAuthContext } from '../../../context/AuthContext';

export default function StatsCard({card}) {
    const { Icon, label, value, change, trend, accent, iconBg, border, trendColor, trendBg } = card;
    

    

    return (

        <div
            className={`relative bg-white rounded-2xl border ${border} shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col`}
        >
            {/* Accent bar */}
            <div className={`h-1 w-full `} />

            <div className="p-5 flex flex-col gap-4 flex-1">
                {/* Icon + Trend */}
                <div className="flex items-start justify-between">
                    <div className={`p-2.5 rounded-xl ${iconBg}`}>
                        <Icon className="text-xl" />
                    </div>
                   
                </div>

                {/* Value + Label */}
                <div>
                    <p className="text-2xl font-bold text-slate-800 tracking-tight">
                        {value}
                    </p>
                    <p className="text-sm text-slate-500 mt-0.5">{label}</p>
                </div>
            </div>
        </div>
    );
}

