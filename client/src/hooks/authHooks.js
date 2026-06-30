// hooks/useAuth.js
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosApi.js';
import { toast } from 'react-toastify';




// ─── Regidter User ──────────────────────────────────────────────────────── (AddUserModal.jsx)

export const useRegister = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    // Register mutation
    const { mutate, isPending } = useMutation({
        mutationFn: async (userData) => {
            const response = await api.post('/auth/register', userData);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message)
            queryClient.invalidateQueries({ queryKey: ['allUsers'] })

        },
        onError: (error) => {
            console.error('Registration failed:', error);
            toast.error(error.response?.data?.message)
        },
    });

    return {
        mutate, isPending
    }
}



// ─── Get Current User ──────────────────────────────────────────────────────── (AuthContext.jsx)

export const useCurrentUser = () => {
    const queryClient = useQueryClient();


    // Get current user query
    const { data: user, isLoading, error, refetch, } = useQuery({
        queryKey: ['currentUser'],
        queryFn: async (params) => {
            const response = await api.get('/auth/me');
            console.log("USer Status Fertched again")
            return response.data.user;
        },
        retry: false,
        staleTime: 2 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
        refetchInterval: 3 * 60 * 1000

    });

    return {
        user,
        isLoading,
        error,
        isAuthenticated: !!user,
        refetchUser: refetch,
    }
}


// ─── User Login ──────────────────────────────────────────────────────── (Login.jsx)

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

    });

    return {
        login: mutate,
        loginAsync: mutateAsync,
        isLoggingIn: isPending,
        loginError: isError,
    }
}



// ─── Update Username and Email ──────────────────────────────────────────────────────── ()

export const useUpdateUser = () => {
    const queryClient = useQueryClient()
    const { mutate, isPending, isError, mutateAsync } = useMutation({
        mutationFn: async (userData) => {
            const response = await api.patch('/auth/update-user', userData);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message)
            queryClient.invalidateQueries({})

        },
        onError: (error) => {
            toast.error(error.response?.data?.message)
            console.error('Update Failed:', error);
        },
    });
    return {
        updateUserAndEmail: mutate,
        // loginAsync: mutateAsync,
        isUpdatingNameAndEmail: isPending,
        updateNameAndEmailError: isError,
    }
}


// ─── Update Password ──────────────────────────────────────────────────────── ()

export const useUserPassword = () => {
    const queryClient = useQueryClient()
    const { mutate, isPending, isError, mutateAsync } = useMutation({
        mutationFn: async (userData) => {
            const response = await api.patch('/auth/update-password', userData);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message)
            queryClient.invalidateQueries({})

        },
        onError: (error) => {
            console.error('Update Failed:', error);
            toast.error(
                error.response?.data?.message || "Something went wrong"
            )
        },
    });
    return {
        updateUserPassword: mutate,
        isUpdatingPassword: isPending,
        updatePasswordError: isError,
    }
}


// ─── Change Password on Login ──────────────────────────────────────────────────────── ()

export const useChangeUserPassword = () => {
    const queryClient = useQueryClient()
    const { mutate, isPending, isError } = useMutation({
        mutationFn: async (userData) => {
            const response = await api.patch('/auth/change-password', userData);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message)
            queryClient.invalidateQueries({})

        },
        onError: (error) => {
            console.error('Update Failed:', error);
            toast.error(
                error.response?.data?.message || "Something went wrong"
            )
        },
    });

    return { mutate, isPending }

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


//Fetch all users


export const useGetAllUsers = ({ page, search, role, shop }) => {
    const queryClient = useQueryClient();


    const { data: users, isLoading, error, refetch, } = useQuery({
        queryKey: ['allUsers', {
            page,
            search: search || '',
            role: role || '',
            shop: shop || '',
        }],
        queryFn: async () => {
            const response = await api.get(`/auth/users?page=${page}&search=${search}&role=${role}&shop=${shop}`);
            return response.data;
        },
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
        onError: (error) => {
            console.error('Failed to fetch user:', error);
        },
    });

    return {
        users,
        isLoading,
        error,
    }
}




// ─── Fetch User Stats ──────────────────────────────────────────────────────── ()
export const useGetUserStats = () => {
    const queryClient = useQueryClient()

    const { data: userStats, isLoading: userStatsLoading, isError } = useQuery({
        queryKey: ['user-stats'],
        queryFn: async () => {
            const response = await api.get('/auth/stats')
            return response.data
        },
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
        onError: (error) => {
            console.error('Failed to fetch Stats:', error);
        },
    })

    return { userStats, userStatsLoading }
}





// ─── Disable User Account ──────────────────────────────────────────────────────── ()

export const useDisableUser = () => {
    const queryClient = useQueryClient()
    const { mutate, isPending } = useMutation({
        mutationFn: async (id) => {
            const response = await api.patch(`/auth/disable-user/${id}`);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message)
            queryClient.invalidateQueries({ queryKey: ['user-stats'] })
            queryClient.invalidateQueries({ queryKey: ['allUsers'] })

        },
        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Error Disabling User"
            )
        },
    })

    return { mutate, isPending }

}


// ─── Disable User Account ──────────────────────────────────────────────────────── ()

export const useActivateUser = () => {
    const queryClient = useQueryClient()
    const { mutate, isPending } = useMutation({
        mutationFn: async (id) => {
            const response = await api.patch(`/auth/activate-user/${id}`);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message)
            queryClient.invalidateQueries({ queryKey: ['user-stats'] })
            queryClient.invalidateQueries({ queryKey: ['allUsers'] })

        },
        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Error Activating User"
            )
        },
    })

    return {
        mutate, isPending

    }

}

// ─── Admin Chnage User Password ──────────────────────────────────────────────────────── ()

export const useAdminChangepassword = () => {
    const queryClient = useQueryClient()
    const { mutate, isPending } = useMutation({
        mutationFn: async ({ id, newPassword }) => {
            const response = await api.patch(`/auth/user-password/${id}`, { newPassword });
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message)


        },
        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Error Changing Password"
            )
        },
    })

    return {
        mutate, isPending

    }

}


// ─── Admin Chnage User Password ──────────────────────────────────────────────────────── ()

export const useAdminUpdateUser = () => {
    const queryClient = useQueryClient()
    const { mutate, isPending } = useMutation({
        mutationFn: async ({ id, userData }) => {
            const response = await api.patch(`/auth/updating-user/${id}`, userData);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message)
            queryClient.invalidateQueries({ queryKey: ['user-stats'] })
            queryClient.invalidateQueries({ queryKey: ['allUsers'] })

        },
        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Error Updating"
            )
        },
    })

    return {
        mutate, isPending

    }

}