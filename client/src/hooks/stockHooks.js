// hooks/useAuth.js
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosApi.js';
import { toast } from 'react-toastify';






// ─── Manage Stock ──────────────────────────────────────────────────────── (ManageStockModal.jsx)

export const useManageStock = ({ currentShop, productId }) => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: async (formData) => {
      const response = await api.post(`/stock/manage-stock/${productId}`, formData)
      return response.data
    },
    onSuccess: (data) => {
      toast.success(data.message || "Changes Saved");
      queryClient.invalidateQueries({ queryKey: ['stats', currentShop] });
      queryClient.invalidateQueries({ queryKey: ['products', currentShop] });
      queryClient.invalidateQueries({ queryKey: ['activities', 'recent', currentShop] });
      queryClient.invalidateQueries({ queryKey: ['stock-history', currentShop] })
      queryClient.invalidateQueries({ queryKey: ['charts', currentShop] })
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Something went wrong");
    },
  });

  return { manageStock: mutate, manageStockPending: isPending };
};





// ─── Recent Activities ──────────────────────────────────────────────────────── (RecentActivity.jsx)

export const useRecentActivities = ({ currentShop }) => {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['activities', 'recent', currentShop],
    queryFn: async () => {
      const response = await api.get(`/stock/recent-activities?shopId=${currentShop}`)
      return response.data
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  return {
    recentActivities: data,
    recentLoading: isLoading,
    isError,
    error, refetch
  };

};


// ─── Stock Movements (Pie Chart) ────────────────────────────────────────────────────────────(StockHistory.jsx)

export const useStockMovementChart = ({currentShop}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['charts', currentShop],
    queryFn: async () => {
      const response = await api.get(`/stock/get-charts?shopId=${currentShop}`)
      return response.data
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  return{
    raw: data.data, isLoading, isError
  }
}





// ─── Stock History ────────────────────────────────────────────────────────────(StockHistory.jsx)

export const useStockHistory = ({ currentShop }) => {
  return useInfiniteQuery({
    queryKey: ['stock-history', currentShop],
    queryFn: async ({ pageParam }) => {
      const response = await api.get(`/stock/stock-history?page=${pageParam}&limit=5`)
      return response.data
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination.has_next ? lastPage.pagination.page + 1 : undefined,
  });
};




