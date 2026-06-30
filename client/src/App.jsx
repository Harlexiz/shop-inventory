import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { router } from './router/router.jsx'
import { RouterProvider } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ToastContainer } from "react-toastify";
import AxiosSync from './utils/AxiosSync.jsx'
import { ShopProvider } from './context/ShopContext.jsx'


const queryClient = new QueryClient

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <ToastContainer
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={true}
        toastStyle={{
          fontSize: "12px",
        }}

      />


      <ShopProvider>
        <AxiosSync />

        <RouterProvider router={router} />

      </ShopProvider>

    </QueryClientProvider>


  )
}

export default App
