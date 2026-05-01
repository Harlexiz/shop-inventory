import React from 'react'
import { FaFilter, FaSearch, FaUserShield } from 'react-icons/fa'

export default function Filters() {
    return (
        <div className="flex flex-col md:flex-row md:items-center gap-3">

            {/* 🔍 Search Bar */}
            <div className="flex items-center gap-2 border rounded-lg px-3 py-2 w-full h-9  bg-white">
                <FaSearch className="text-gray-400" />
                <input
                    type="text"
                    value="Emilokan"
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search users..."
                    className="w-full outline-none text-sm"
                />
            </div>

            {/*  Role Filter */}
            <div className="flex items-center gap-2 border rounded-lg px-3 py-2 h-9 bg-white">
                <FaUserShield className="text-gray-500" />
                <select
                    value={"Tehed"}
                    onChange={(e) => setRole(e.target.value)}
                    className="text-sm outline-none bg-transparent"
                >
                    <option value="">All Roles</option>
                    <option value="admin">Admin</option>
                    <option value="staff">Staff</option>
                </select>
            </div>

          
        </div>
    )
}
