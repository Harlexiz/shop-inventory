import React, { useState } from 'react'
import Filters from './Filters'
import { FaPenSquare, FaPlus, FaTrash } from 'react-icons/fa'
import ManageUserModal from './ManageUserModal';
import AddUserModal from './AddUserModal';




const mockUsers = [
    { name: "Amara Okafor", email: "amara.okafor@example.com", role: "Engineering", createdAt: "2024-01-12" },
    { name: "James Whitfield", email: "j.whitfield@example.com", role: "Design", createdAt: "2024-02-03" },
    { name: "Sofia Mendes", email: "sofia.mendes@example.com", role: "Product", createdAt: "2024-02-18" },
    { name: "Kwame Asante", email: "kwame.a@example.com", role: "Marketing", createdAt: "2024-03-05" },
    { name: "Lena Fischer", email: "lena.fischer@example.com", role: "Engineering", createdAt: "2024-03-22" },
    { name: "Tariq Al-Rashid", email: "tariq.rashid@example.com", role: "Design", createdAt: "2024-04-09" },
];

export default function ManageUser() {
    const [isLoading, setIsLoading] = useState(false)
    // State to set the user i want to manage
    const [managingUser, setManagingUser] = useState(null);
    const [addUser, setAddUser] = useState(false)
    return (
        <div>
            <div className='px-4 mb-8'>
                <h1 className='text-xl   font-semibold'> Manage Users</h1>
                <p className='text-sm '>Fill in the details below to add a new product to your inventory.</p>
            </div>

            {/*Filters */}
            <div className='flex items-end  gap-4   mb-8'>
                <div className='flex-1'>
                    <Filters />
                </div>
                <button className='bg-blue-500 py-2 px-3 text-white rounded-lg text-sm h-9 cursor-pointer'  onClick={()=>setAddUser(true)}><FaPlus className='inline-flex mr-2'
                  onClick={()=>setAddUser(true)}
                />Add Users</button>
            </div>

            <div style={{ overflowX: "auto" }}>
                {isLoading ?

                    (
                        <p>Loading...</p>
                    ) :

                    (
                        <table style={{ width: "100%", borderCollapse: "collapse" }} >
                            <thead>
                                <tr style={{ background: "#f8fafc" }}>
                                    {["Name", "Email", "Role", "Created On", "Actions"].map((h) => (
                                        <th key={h} style={{ padding: "11px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 0.8, textTransform: "uppercase", whiteSpace: "nowrap", borderBottom: "1px solid #f1f5f9" }}>
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {mockUsers?.length > 0 ? // Result has at least one product

                                    (
                                        mockUsers.map((user, i) => (
                                            <tr key={user.name}>
                                                {/*User Name */}
                                                <td style={{ padding: "14px 16px", borderBottom: i < mockUsers.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                                    <span style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{user.name}</span>
                                                </td>

                                                {/*Email */}
                                                <td style={{ padding: "14px 16px", borderBottom: i < mockUsers.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                                    <span style={{ fontSize: 13, color: "#64748b" }}>{user.email}</span>
                                                </td>
                                                {/*Role */}
                                                <td style={{ padding: "14px 16px", borderBottom: i < mockUsers.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                                    <span style={{ fontSize: 13, color: "#64748b" }}>{user.role}</span>
                                                </td>

                                                {/*Created On */}
                                                <td style={{ padding: "14px 16px", borderBottom: i < mockUsers.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                                    <span style={{ fontSize: 13, color: "#64748b" }}>{user.createdAt}</span>
                                                </td>






                                                {/*Actions */}
                                                <td style={{ padding: "14px 16px", borderBottom: i < mockUsers.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                                    <div style={{ display: "flex", gap: 8 }}>
                                                        <button
                                                            className="action-btn p-1 text-sm  rounded-sm cursor-pointer hover:bg-[#831515]"
                                                            onClick={() => setManagingUser(user)}
                                                            style={{ background: "#eef2ff", color: "#6366f1", borderColor: "#c7d2fe" }}
                                                        >
                                                            Manage User
                                                        </button>
                                                        <button
                                                            className="action-btn"
                                                            style={{ background: "#fff", color: "#64748b", borderColor: "#e2e8f0" }}
                                                        >
                                                            <FaPenSquare />
                                                        </button>
                                                        <button className=''>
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
                                                No user found
                                            </td>
                                        </tr>
                                    )

                                }

                            </tbody>
                        </table>
                    )}



                {/*Pagination buttons */}

            </div>

            

            {/*Modal for adding users  */}
            {
                addUser  && (
                    <AddUserModal onClose={()=>setAddUser(false)} />
                )
            }
            {/*Modal for managing users*/}
            {managingUser && (
                <ManageUserModal
                    user={managingUser}
                    onClose={() => setManagingUser(null)}

                />
            ) }
        </div>
    )
}
