import axios from 'axios'
import {useQueryClient} from '@tanstack/react-query'
import { toast } from 'react-toastify';

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': "application/json"
    }
})

let isLoggingOut = false

// const queryClient = useQueryClient()

api.interceptors.response.use((response) => response, async (error) => {
        const status = error.response?.status;
        const message = error.response?.data?.message;

        if ( !isLoggingOut && status === 403 && message === "Account is disabled" ) {
            isLoggingOut = true;
            console.log("This Interceptror don run")

            try {
                await api.post("/auth/logout"); // This snusres the tojen is cleared
              
            } catch (error) {
                // Ignore logout errors
            }

           
        }

        return Promise.reject(error);
    }
);



export default api

