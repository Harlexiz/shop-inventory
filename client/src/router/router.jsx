import { createBrowserRouter, Navigate, Outlet } from "react-router-dom"
import Login from "../components/Login"
import Landing from "../components/Dashboard/Landing"
import ProtectedRoute from "../components/Protected/ProtectedRoute"
import { AuthProvider } from "../context/AuthContext"
import Dashboard from "../components/Dashboard/dashboard/Dashboard"
import ManageProduct from "../components/Dashboard/manage-product/ManageProduct"
import AddProduct from "../components/Dashboard/add-product/AddProduct"
import AxiosSync from "../utils/AxiosSync"
import ManageUser from "../components/Dashboard/manage-users/ManageUser"
import Profile from "../components/Dashboard/profile/Profile"
import StockHistory from "../components/Dashboard/stock-history/StockHistory"


export const router = createBrowserRouter([

    {
        element: (
            <AuthProvider>
                <AxiosSync />
                <Outlet />
            </AuthProvider>
        ),
        children: [

            {
                path: "/",
                element: <Navigate to="/login" />
            },
            {
                path: "/login",
                element: <Login />
            },

            // Dashboard

            {
                path: "/dashboard",
                element: <ProtectedRoute>
                    <Landing />
                </ProtectedRoute>,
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
            }

        ]
    }




])

