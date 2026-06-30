import React, { useEffect, useState } from 'react'
import Filters from './Filters'
import { FaChevronLeft, FaChevronRight, FaPenSquare, FaPlus, FaTrash } from 'react-icons/fa'
import {
    HiOutlineUsers,
    HiOutlineShieldCheck,
    HiOutlineBadgeCheck,
    HiOutlineUserRemove,
} from "react-icons/hi";
import ManageUserModal from './ManageUserModal';
import AddUserModal from './AddUserModal';
import useDebounce from '../../../utils/debounce';
import { useCallback } from 'react';
import { useGetAllUsers, useGetUserStats } from '../../../hooks/authHooks.js';
import UserTable from './UserTable';
import { getPages } from '../../../utils/getPage.js';
import UserStatsCard from './UserStatsCard.jsx';
import EditUserModal from './EditUserModal.jsx';
import DeleteUserModal from './DeleteUserModal.jsx';
import { useShopContext } from '../../../context/ShopContext.jsx';
import Loader from '../../../utils/Loader.jsx';





const userStatColors = [
    {  // Users
        Icon: HiOutlineUsers,
        iconBg: "bg-blue-50 text-blue-600",
    },
    {

        // Active users
        Icon: HiOutlineBadgeCheck,
        iconBg: "bg-green-50 text-green-600",
    },
    {
        Icon: HiOutlineUserRemove,
        iconBg: "bg-red-50 text-red-600",
    },
    {

        //Admin
        Icon: HiOutlineShieldCheck,
        iconBg: "bg-purple-50 text-purple-600",
    },

]

export default function ManageUser() {



    const [search, setSearch] = useState("")
    const [role, setRole] = useState("")
    const [userShop, setUserShop] = useState("")
     console.log("The user shop to fetch is ", userShop)

    const [page, setPage] = useState(1)

    useEffect(() => { // This ensures the results  returned starts from page 1
        setPage(1);
    }, [search, role]);


    const { shops } = useShopContext()


    // Debounce query
    const debouncedQuery = useDebounce(search, 600)
    console.log("The deboucned query is ", debouncedQuery)


    // State to set the user i want to manage
    const [managingUser, setManagingUser] = useState(null);
    const [addUser, setAddUser] = useState(false)
    const [editUser, setEditUser] = useState(null)
    const [deleteUser, setDeleteUser] = useState(null)

    console.log("User being managed ", managingUser)

    // Fetch All Users

    const { users, isLoading, error } = useGetAllUsers({
        page,
        role,
        shop: userShop,
        search: debouncedQuery,
        
    })

    //Get all user stats

    const { userStats, userStatsLoading } = useGetUserStats()

    console.log("Stats ", userStats)




    //Callback for setting search
    // const setSearchKeyword = useCallback(()=>{
    //     setSearch()
    // }, [])
    return (
        <div>
            <div className='px-4 mb-8'>
                <h1 className='text-xl   font-semibold'> Manage Users</h1>
                <p className='text-sm '>Fill in the details below to add a new product to your inventory.</p>
            </div>

            {/*User Stats */}

            <div className="my-8">
                {
                    <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'>
                        <UserStatsCard label={"Total Users"} value={userStats?.data.total} colors={userStatColors[0]} />
                        <UserStatsCard label={"Active Users"} value={userStats?.data.active} colors={userStatColors[1]} />
                        <UserStatsCard label={"Inactive Users"} value={userStats?.data.inactive} colors={userStatColors[2]} />
                        <UserStatsCard label={"Admins"} value={userStats?.data.admins} colors={userStatColors[3]} />

                    </div>
                }

            </div>

            {/*Filters */}
            <div className='flex items-end  gap-4   mb-8'>
                <div className='flex-1'>
                    <Filters setSearch={setSearch} shops={shops} setRole={setRole} setUserShop={setUserShop} />
                </div>
                <button className='bg-blue-500 py-2 px-3 text-white rounded-lg text-sm h-9 cursor-pointer' onClick={() => setAddUser(true)}><FaPlus className='inline-flex mr-2'
                    onClick={() => setAddUser(true)}
                />Add Users</button>
            </div>





            <div style={{ overflowX: "auto" }}>
                {isLoading ?

                    (
                        <Loader />
                    ) :

                    (
                        <UserTable userData={users?.data} setManagingUser={setManagingUser} setEditUser={setEditUser} setDeleteUser={setDeleteUser} />
                    )}



                {/*Pagination buttons */}

                {users?.data?.length > 0 &&
                    <div className='flex justify-between  w-full items-center px-4 mt-6'>

                        <p className='text-xs'>{page} of {users?.pagination?.totalPages} pages</p>

                        <div className=' flex items-center border rounded-md border-gray-300'>
                            <button onClick={() => setPage((p) => p - 1)} disabled={page === 1}
                                className={`${page === 1 ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}  h-6 min-w-6 px-3 inline-flex
                                            items-center justify-center gap-1.5 border-r border-gray-300 text-xs`}>
                                <FaChevronLeft /> Previous
                            </button>

                            {/*Single Page Buttons */}
                            {getPages(page, users?.pagination?.totalPages).map((p, i) =>
                                p === '...'
                                    ? <span key={`dots-${i}`} className="dots">...</span>
                                    : <button
                                        key={p}
                                        className={` cursor-pointer h-7 min-w-7 border-r border-gray-300  text-xs ${page === p ? 'bg-blue-500 text-white' : ''}`}
                                        onClick={() => setPage(p)}
                                    >
                                        {p}
                                    </button>
                            )}


                            <button onClick={() => setPage((p) => p + 1)} disabled={page === users?.pagination?.totalPages}
                                className={`${page === users?.pagination?.totalPages ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}  h-7 min-w-7 px-3 inline-flex
                                            items-center justify-center gap-1.5 text-xs`}
                            >Next <FaChevronRight /></button>
                        </div>


                    </div>
                }
            </div>



            {/*Modal for adding users  */}
            {
                addUser && (
                    <AddUserModal onClose={() => setAddUser(false)} />
                )
            }
            {/*Modals for managing users*/}

            {/*Modal for viewing user details */}
            {managingUser && (
                <ManageUserModal
                    user={managingUser}
                    onClose={() => setManagingUser(null)}

                />
            )}

            {/*Modal for Editing user */}

            {
                editUser && (
                    <EditUserModal
                        user={editUser}
                        onClose={() => setEditUser(null)}
                        shops={shops?.allShops}
                    />
                )
            }

            {/*Modal for Deleting user */}

            {
                deleteUser && (
                    <DeleteUserModal
                        user={deleteUser}
                        onClose={() => setDeleteUser(null)}


                    />

                )

            }
        </div>
    )
}
