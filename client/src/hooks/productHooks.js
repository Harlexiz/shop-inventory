// hooks/useAuth.js
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosApi.js';
import { toast } from 'react-toastify';





// ---------------------Shop Stats--------------------(Dashboard.jsx)

export const useShopStats = ({ currentShop }) => {

    const { data: stats, isLoading, error, refetch } = useQuery({
        queryKey: ['stats', currentShop],
        queryFn: async () => {
            const response = await api.get(`/shop/get-stats`);
            return response.data;
        },
        retry: false,
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
        onError: (error) => {
            console.error('Failed to fetch stats:', error);
        },

    })

    return { stats, isLoading, error, refetch }

}




// ---------------------Add Product--------------------(AddProduct.jsx)

export const useAddProduct = ({ currentShop }) => {
    const queryClient = useQueryClient();
    const navigate = useNavigate()
    const { mutate, isPending } = useMutation({
        mutationFn: async (formData) => {
            const response = await api.post(`/products/add-product`, formData)
            return response.data
        },
        onSuccess: (data) => {
            //Product succefully added 
            toast.success(data.message || "Product Added Successfully")
            queryClient.invalidateQueries({ queryKey: ['stats', currentShop] })
            queryClient.invalidateQueries({ queryKey: ['products', currentShop] })
            queryClient.invalidateQueries({ queryKey: ['stock-history', currentShop] })
            queryClient.invalidateQueries({ queryKey: ['activities', 'recent', currentShop] })
            navigate('/dashboard/manage-product')
        },

        onError: (error) => {
            console.log(error.message)
            //Toast

        }
    })
    return {
        addProduct: mutate,
        addProductPending: isPending
    }

}



// ---------------------Get All Products--------------------(AddProduct.jsx)


export const useGetAllProducts = ({ currentShop, page, search, category, stock, sort }) => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['products', currentShop, page, search, category, stock, sort],
        queryFn: async () => {
            const response = await api.get(`/products/all?page=${page}&search=${search}&category=${category}&sort=${sort}&stock=${stock}`);
            return response.data;
        },

        retry: false,
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
        onError: (error) => {

            console.error('Failed to fetch stats:', error);
        },
    });
    return { getProducts: data, getProductsLoading: isLoading, getProductsError: isError }
}




// ---------------------Add Product--------------------(AddProduct.jsx)

export const useDeleteProduct = ({currentShop}) => {
    const queryClient = useQueryClient();
    const navigate = useNavigate()

    const { mutate, isPending } = useMutation({
        mutationFn: async (productID) => {
            const response = await api.delete(`/products/${productID}`)
            return response.data
        },
        onSuccess: (data) => {
            //Product succefully added 
            toast.success(data.message || "Product Deleted Successfully")
            queryClient.invalidateQueries({ queryKey: ['stats', currentShop] })
            queryClient.invalidateQueries({ queryKey: ['products', currentShop] })
            // queryClient.invalidateQueries({ queryKey: ['stock-history', currentShop] })
        },
       
        onError: (error) => {
            toast.error(error?.response?.data?.message )
            console.log(error.message)
            //Toast

        }
    })
    return {
        mutate, isPending
    }


}

export const useEditProduct = ({currentShop}) => {
    const queryClient = useQueryClient();
    
    const { mutate, isPending } = useMutation({
        mutationFn: async ({productID, formData}) => {
            const response = await api.patch(`/products/${productID}`, formData)
            return response.data
        },
        onSuccess: (data) => {
            //Product succefully added 
            toast.success(data.message || "Product Edit Successfully")
            queryClient.invalidateQueries({ queryKey: ['stats', currentShop] })
            queryClient.invalidateQueries({ queryKey: ['products', currentShop] })
            // queryClient.invalidateQueries({ queryKey: ['stock-history', currentShop] })
        },
       
        onError: (error) => {
            toast.error(error?.response?.data?.message )
            console.log(error.message)
            //Toast

        }
    })
    return {
        mutate, isPending
    }

}



