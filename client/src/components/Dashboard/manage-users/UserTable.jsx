import React from 'react'
import { FaEye, FaPenSquare, FaTrash, FaTrashAlt } from 'react-icons/fa'


const userStatus = (status)=>{
    if(status){
        return "active"
    }else{
        return "inactive"
    }
}
export default function UserTable({userData, setManagingUser, setEditUser, setDeleteUser }) {


    console.log("User data", userData)
    return (
        <table style={{ width: "100%", borderCollapse: "collapse" }} >
            <thead>
                <tr style={{ background: "#f8fafc" }}>
                    {["Name", "Email", "Role", "Status", "Actions"].map((h) => (
                        <th key={h} style={{ padding: "11px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 0.8, textTransform: "uppercase", whiteSpace: "nowrap", borderBottom: "1px solid #f1f5f9" }}>
                            {h}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {userData?.length > 0 ? // Result has at least one product

                    (
                        userData?.map((user, i) => (
                            <tr key={user._id}>
                                {/*User Name */}
                                <td style={{ padding: "14px 16px", borderBottom: i < userData?.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <span style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{user.name}</span>
                                </td>

                                {/*Email */}
                                <td style={{ padding: "14px 16px", borderBottom: i < userData?.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <span style={{ fontSize: 13, color: "#64748b" }}>{user.email}</span>
                                </td>

                                 {/*Email */}
                                <td style={{ padding: "14px 16px", borderBottom: i < userData?.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <span style={{ fontSize: 13, color: "#64748b" }}>{user.role}</span>
                                </td>

                                
                                 {/*Status*/}
                                <td style={{ padding: "14px 16px", borderBottom: i < userData?.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <span style={{ fontSize: 13, color: "#64748b" }}>{userStatus(user.isActive)}</span>
                                </td>


                                {/*Actions */}
                                <td style={{ padding: "14px 16px", borderBottom: i < userData?.length - 1 ? "1px solid #f8fafc" : "none" }}>
                                    <div style={{ display: "flex", gap: 8 }}>
                                        <button
                                            className=" size-6 p-1 text-xs border-blue-300 text-blue-300  rounded-sm cursor-pointer border flex items-center justify-center"
                                            onClick={() => setManagingUser(user)}
                                           
                                        >
                                            <FaEye />
                                        </button>
                                        <button 
                                            className="border cursor-pointer border-green-300 text-green-300 p-1 rounded-sm size-6 flex items-center justify-center text-xs"
                                            onClick={()=>setEditUser(user)}
                                        >
                                            <FaPenSquare />
                                        </button>
                                        <button className='border p-1 cursor-pointer rounded-sm text-xs size-6 flex items-center justify-center border-red-300 text-red-300'
                                        onClick={()=>setDeleteUser(user)}
                                        >
                                            <FaTrashAlt />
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
    )
}
