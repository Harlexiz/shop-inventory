import React, { useEffect, useRef } from 'react'
import { useStockHistory } from '../../../hooks/stockHooks'
import HistoryCard from './HistoryCard'
import Loader  from '../../../utils/Loader.jsx'
import { useShopContext } from '../../../context/ShopContext.jsx'

export default function StockHistory() {
    const { currentShop } = useShopContext()


    const stockHistory = useStockHistory({ currentShop: currentShop?._id })

    // Flatten all pages into one array
    const rows = stockHistory.data?.pages.flatMap(page => page.data) ?? [];
    console.log(rows)
    const lastIndex = rows.length - 1;

    // Ref goes on the LAST row — when it enters the viewport, fetch next page
    const sentinelRef = useRef(null);
    useEffect(() => {
        const el = sentinelRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && stockHistory.hasNextPage && !stockHistory.isFetchingNextPage) {
                stockHistory.fetchNextPage();
            }
        },
            { rootMargin: "0px 0px 0px 0px", threshold: 1.0 })

        observer.observe(el);
        return () => observer.disconnect();
    }, [rows.length, stockHistory.hasNextPage, stockHistory.isFetchingNextPage, stockHistory.fetchNextPage])


   
    if (stockHistory.isError) {
        return <p className="text-center text-red-500 py-10">{stockHistory.error.message}</p>;
    }

    return (
        <>
            <div className='mb-8'>
                <h1 className='text-xl   font-semibold'> Stock History</h1>

            </div>

            {stockHistory.isLoading ?
                (
                    <Loader message={"stock history"} />
                ) :
                (
                    <div>
                        {rows.map((row, index) => {
                            const isLast = index === lastIndex
                            return (
                                <div key={row._id} ref={isLast ? sentinelRef : null} className='mb-4'>
                                    <HistoryCard item={row} />
                                </div>
                            )
                        })}
                    </div>

                )}




            {/* Loading spinner while fetching next page */}
            {stockHistory.isFetchingNextPage && (
                <p className="text-center text-gray-400 text-sm py-4">
                    Loading more...
                </p>
            )}

            {/* End of list message */}
            {!stockHistory.hasNextPage && rows.length > 0 && (
                <p className="text-center text-gray-400 text-sm py-4">
                    All {rows.length} records loaded
                </p>
            )}
        </>
    )
}
