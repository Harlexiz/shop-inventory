import { formatTimeAgo } from "../../../utils/formatTime";
import { useRecentActivities } from "../../../hooks/stockHooks";
import Loader from  '../../../utils/Loader.jsx'
import { useCurrentUser } from "../../../hooks/authHooks.js";
import { useShopContext } from "../../../context/ShopContext.jsx";


const actionStyles = {
  restock: {
    badge: "bg-emerald-500 text-white ",
    qty: "text-emerald-500 font-semibold",
    dot: "bg-emerald-400",
  },
  sale: {
    badge: "bg-red-500 text-white",
    qty: "text-red-500 font-semibold",
    dot: "bg-sky-400",
  },

  new: {                                          
    badge: "bg-blue-500 text-white",
    qty: "text-blue-500 font-semibold",
    dot: "bg-blue-400",
  },
  damage: {                                       
    badge: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    qty: "text-amber-600 font-semibold",
    dot: "bg-amber-400",
  },
};

export default function RecentActivityTable() {


  const {user} = useCurrentUser()
  const {currentShop} = useShopContext()
 



  const { recentActivities, recentLoading, isError, error, refetch } = useRecentActivities({ currentShop: currentShop?._id })



  return (


    <div className="overflow-x-auto  w-full ">
      {/* Desktop Table */}
      <table className="hidden md:table w-full text-sm ">
        <thead>
          <tr className="bg-slate-50 text-left text-xs font-semibold text-slate-400 uppercase tracking-wide">
            <th className="px-5 py-3">Product</th>
            <th className="px-4 py-3">Action</th>
            <th className="px-4 py-3">Quantity</th>
            <th className="px-4 py-3">By</th>
            <th className="px-4 py-3 text-right">Time</th>
          </tr>
        </thead>
        {/*Table body */}

        <tbody>
          {recentLoading ?
            (
              <tr>
                <td colSpan="5" className="px-5 py-12 text-center">
                  <Loader />
                </td>
              </tr>
            ) :
            isError ?
              (
                <tr>
                  <td colSpan="5" className="px-5 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
                        <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700">Failed to load activities</p>
                        <p className="text-xs text-slate-500 mt-1">{error.message || 'Something went wrong'}</p>
                      </div>
                      <button
                        onClick={() => refetch()}
                        className="mt-2 px-4 py-2 text-xs font-medium text-white bg-slate-600 hover:bg-slate-700 rounded-lg transition-colors"
                      >
                        Retry
                      </button>
                    </div>
                  </td>
                </tr>
              ) :
              recentActivities?.data?.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-5 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <p className="text-4xl">📦</p>
                      <p className="text-sm text-slate-500">No recent activities</p>
                    </div>
                  </td>
                </tr>
              ) :
                (
                  recentActivities?.data.map((item) => {
                    const styles = actionStyles[item.action];
                    return (
                      <tr key={item._id} className="hover:bg-slate-50 transition-colors duration-100">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            {/* <span className={`w-2 h-2 rounded-full shrink-0 ${styles.dot}`} /> */}
                            <span className="font-medium text-slate-700 text-xs">{item?.productId?.productName}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className={`text-xs px-2.5 py-1 rounded-full ${styles.badge}`}>
                            {item.action}
                          </span>
                        </td>
                        <td className={`px-4 py-3.5 text-xs ${styles.qty}`}>
                          {`${item.action === 'restock' || item.action === 'new' ? '+' : '-'}${item.quantity}`}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-400">{item.createdBy}</td>
                        <td className="px-4 py-3.5 text-right text-xs text-slate-400">
                          {formatTimeAgo(item.createdAt)}
                        </td>
                      </tr>
                    );
                  })
                )}
        </tbody>

      </table>

      {/* Mobile Card List */}
      <div className="md:hidden divide-y divide-slate-100">
        {recentActivities?.data.map((item) => {
          const styles = actionStyles[item.action];
          return (
            <div key={item._id} className="px-4 py-3.5 space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`w-2 h-2 mt-0.5 rounded-full shrink-0 ${styles.dot}`} />
                  <span className="font-medium text-slate-700 text-sm">{item.productId?.productName}</span>
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap">{formatTimeAgo(item.createdAt)}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 pl-4">
                <span className={`text-xs px-2.5 py-0.5 rounded-full ${styles.badge}`}>{item.action}</span>
                <span className={`text-xs ${styles.qty}`}>{`${item.action === 'restock' ? '+' : '-'}${item.quantity}`}</span>
                <span className="text-xs text-slate-400">{user?.name}</span>

              </div>
            </div>
          );
        })}
      </div>
    </div>

  );
}