import { createBrowserRouter, Navigate, Outlet } from "react-router-dom"
import Login from "../components/Login"
import Landing from "../components/Dashboard/Landing"
import ProtectedRoute from "../components/Protected/ProtectedRoute"
import Dashboard from "../components/Dashboard/dashboard/Dashboard"
import ManageProduct from "../components/Dashboard/manage-product/ManageProduct"
import AddProduct from "../components/Dashboard/add-product/AddProduct"
import ManageUser from "../components/Dashboard/manage-users/ManageUser"
import Profile from "../components/Dashboard/profile/Profile"
import StockHistory from "../components/Dashboard/stock-history/StockHistory"
import ChangePassword from "../components/ChangePassword"
import RootRedirect from "../components/RootRedirect"


export const router = createBrowserRouter([

    //Public Routes
    {
        path: '/',
        element: <RootRedirect />
    },


    {
        path: '/login',
        element: <Login />
    },

    // Protected Routes
    {
        element: <ProtectedRoute />,
        children: [
            {
                path: '/dashboard',
                element: <Landing />,
                children: [
                    {
                        index: true,
                        element: <Dashboard />
                    },
                    {
                        path: "profile",
                        element: <Profile />
                    },
                    {
                        path: "add-product",
                        element: <AddProduct />
                    },
                    {
                        path: 'manage-product',
                        element: <ManageProduct />
                    },
                    {
                        path: 'stock-history',
                        element: <StockHistory />
                    },
                    {
                        path: 'analytics',
                        element: <p>Analytics</p>
                    },
                    {
                        path: "manage-users",
                        element: <ManageUser />
                    }
                ]

            },

            {
                path: '/change-password',
                element: <ChangePassword />,
            },
        ]
    }


])

