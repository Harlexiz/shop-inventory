// hooks/useAuth.js
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosApi.js';
import { toast } from 'react-toastify';










export const useAuth = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();





    // Register mutation
    const registerMutation = useMutation({
        mutationFn: async (userData) => {
            const response = await api.post('/auth/register', userData);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message)
            // queryClient.setQueryData(['currentUser'], data.user);
            // navigate('/dashboard');
        },
        onError: (error) => {
            // console.error('Registration failed:', error);
            toast.error(error.response?.data?.message)
        },
    });


   
    return {



        registerUser: registerMutation.mutate,
        registerAsync: registerMutation.mutateAsync,
        isRegistering: registerMutation.isPending,
        registerError: registerMutation.isError,

       

        
    };
};





// ─── Get Current User ──────────────────────────────────────────────────────── (AuthContext.jsx)

export const useCurrentUser = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    // Get current user query
    const { data: user, isLoading, error, refetch, } = useQuery({
        queryKey: ['currentUser'],
        queryFn: async (params) => {
            const response = await api.get('/auth/me');
            return response.data.user;
        },
        retry: false,
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
        onError: (error) => {
            navigate('/login')
            console.error('Failed to fetch user:', error);
        },
    });

    return {
        user,
        isLoading,
        error,
        isAuthenticated: !!user,
        refetchUser: refetch,
    }
}


// ─── Get Current User ──────────────────────────────────────────────────────── (Login.jsx)

export const useLogin = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    // Login mutation
    const { mutate, isPending, isError, mutateAsync } = useMutation({
        mutationFn: async (credentials) => {
            const response = await api.post('/auth/login', credentials);
            return response.data;
        },
        onSuccess: (data) => {
            queryClient.setQueryData(['currentUser'], data.user);
            navigate('/dashboard');
        },
        onError: (error) => {
            console.error('Login failed:', error);
        },
    });

    return {
        login: mutate,
        loginAsync: mutateAsync,
        isLoggingIn: isPending,
        loginError: isError,
    }
}



// ─── Recent Activities ──────────────────────────────────────────────────────── (DesktopAside.jsx, MobileAside.jsx)

export const useLogout = () => {

    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const { mutate, isPending } = useMutation({
        mutationFn: async () => {
            const response = await api.post('/auth/logout');
            return response.data;
        },
        onSuccess: () => {
            queryClient.setQueryData(['currentUser'], null);
            queryClient.clear();
            navigate('/login');
        },
    });

    return {
        logout: mutate,
        isLoggingOut: isPending
    }
}