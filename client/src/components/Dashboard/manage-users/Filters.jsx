import React from 'react'
import { FaFilter, FaSearch, FaUserShield } from 'react-icons/fa'

export default function Filters({ setSearch, shops, setRole, setUserShop }) {

    return (
        <div className="flex flex-col md:flex-row md:items-center gap-3">

            {/* 🔍 Search Bar */}
            <div className="flex items-center gap-2 border rounded-lg px-3 py-2 w-full h-9  bg-white">
                <FaSearch className="text-gray-400" />
                <input
                    type="text"

                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search users..."
                    className="w-full outline-none text-sm"
                />
            </div>

            {/*  Role Filter */}
            <div className="flex items-center gap-2  rounded-sm px-3 py-2 h-9 bg-gray-200 border-4 border-gray-200 cursor-pointer">
                <FaUserShield className="text-blue-500" />
                <select
                    
                    onChange={(e) => setRole(e.target.value)}
                    className="text-sm outline-none bg-transparent cursor-pointer"
                >
                    <option value="">All Roles</option>
                    <option value="admin">Admin</option>
                    <option value="user">Users</option>
                </select>
            </div>

            <div className="flex items-center gap-2  rounded-sm px-3 py-2 h-9 bg-gray-200 border-4 border-gray-200 cursor-pointer">
                <FaUserShield className="text-blue-500" />
                <select
                    onChange={(e) => setUserShop(e.target.value)}
                    className="text-sm outline-none bg-transparent cursor-pointer"
                >
                    <option value="">All Shops</option>
                    {shops?.allShops?.map((shop)=>{
                        return <option key={shop._id}  value={shop._id}>{shop.name}</option>
                    })}
                </select>
            </div>


        </div>
    )
}
