import React from 'react'
import {
    HiOutlineCube,
    HiOutlineCollection,
    HiOutlineCurrencyDollar,
    HiOutlineExclamation,

} from "react-icons/hi";
import StatsCard from './StatsCard';
import RecentActivityTable from './RecentActivity';
import { Link } from 'react-router-dom';
import { useShopStats } from '../../../hooks/productHooks';
import fmt from '../../../utils/fmt.js';
import SwitchShop from '../SwitchShop.jsx';
import { FaHome } from 'react-icons/fa';
import { useCurrentUser } from '../../../hooks/authHooks.js';
import { useShopContext } from '../../../context/ShopContext.jsx';
import PieChart from './PieChart.jsx';




export default function Dashboard() {



    const { user } = useCurrentUser()

    const { shops, currentShop, setCurrentShop } = useShopContext()




    // Fetch Stats 


    const { stats, isLoading } = useShopStats({ currentShop: currentShop?._id })


    console.log("Stats shown ", stats)


    const statCards = [
        {
            id: "total-products",
            label: "Total Products",
            value: stats?.data?.totalProducts,
            Icon: HiOutlineCube,
            accent: "bg-sky-500",
            iconBg: "bg-sky-50 text-sky-600",
            border: "border-sky-100",


        },
        {
            id: "total-units",
            label: "Total Units",
            value: stats?.data?.totalUnits,
            Icon: HiOutlineCollection,
            accent: "bg-violet-500",
            iconBg: "bg-violet-50 text-violet-600",
            border: "border-violet-100",

        },
        {
            id: "inventory-value",
            label: "Inventory Value",
            value: fmt(stats?.data?.inventoryValue),
            Icon: HiOutlineCurrencyDollar,
            accent: "bg-emerald-500",
            iconBg: "bg-emerald-50 text-emerald-600",
            border: "border-emerald-100",

        },
        {
            id: "low-stock",
            label: "Low Stock Alerts",
            value: stats?.data?.lowStockCount,
            Icon: HiOutlineExclamation,
            accent: "bg-amber-500",
            iconBg: "bg-amber-50 text-amber-600",
            border: "border-amber-100",

        },
    ];


    const date = new Date()





    return (


        <div>
            <div className='flex items-end justify-between flex-wrap gap-2 mb-10'>
                <div>

                    <p className='text-xs'>{date.toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                    })}
                    </p>
                    <h1 className='text-2xl font-semibold'> Welcome {user?.name}</h1>

                </div>
                {/* <p className='font-bold'>Ikeja Shop</p> */}

                {
                    user?.role !== 'admin' ?
                        (
                            <div className='px-3 py-2.5 bg-slate-800 text-white text-sm rounded-sm flex items-center gap-2'>
                                <div className="w-7 h-7 rounded-md bg-blue-50 flex items-center justify-center shrink-0">
                                    <FaHome size={14} className="text-blue-600" />
                                </div>
                                <div className="flex flex-col items-start">
                                    <span className="text-[10px] text-gray-400 leading-none">Current shop</span>
                                    <span className="text-xs md:text-sm font-medium text-white leading-tight mt-0.5">
                                        {currentShop?.name}
                                    </span>
                                </div>
                            </div>
                        ) :
                        (
                            <SwitchShop shops={shops?.allShops} />
                        )
                }

            </div>




            {/* ── Stat Cards Grid ── */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {statCards.map((card) => (
                    <StatsCard key={card.id} card={card} />
                ))}

            </div>

            {/*Charts */}

            <div className=' my-10  flex flex-col xl:flex-row'>
                <div className=' flex-2 bg-slate-800 flex items-center justify-center'>
                   <h1 className='text-5xl text-white'>Bar Chart</h1>
                </div>

               <div className='flex-1'>
                 <PieChart  shopID = {currentShop?._id} />
               </div>

            </div>

            {/* ── Recent Activity Table ── */}

            <div className="bg-white hide  rounded-2xl border border-slate-100 shadow-sm overflow-hidden mt-8">

                <div className='mt-8 mb-4  flex items-center justify-between px-5'>
                    <h2 className="text-base font-semibold text-slate-800 text-center">
                        Recent Activity
                    </h2>
                    <Link to={'/dashboard/stock-history'} className='text-sm text-blue-500'>View All</Link>
                </div>

                {/* Table Header */}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-slate-100">



                    <RecentActivityTable />




                    {/* Desktop End*/}


                </div>

            </div>

        </div>
    )
}
