import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { router } from './router/router.jsx'
import { RouterProvider } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ToastContainer } from "react-toastify";


const queryClient = new QueryClient

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <ToastContainer
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={true}

      />
      
        <RouterProvider router={router} />

     
    </QueryClientProvider>


  )
}

export default App
