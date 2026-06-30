import React from 'react'
import SearchBar from './SearchBar'
import { FaArrowLeft, FaArrowRight, FaChevronLeft, FaChevronRight, FaPlus} from 'react-icons/fa'
import {
    HiOutlineTag,   
    HiOutlineCube,
    HiSelector
} from "react-icons/hi";
import { Link } from 'react-router-dom'
import StockBadge from '../../../utils/StockBadge'
import { useState } from 'react'
import ManageStockModal from './ManageStockModal'
import { useGetAllProducts } from '../../../hooks/productHooks'

import fmt from '../../../utils/fmt.js'
import useDebounce from '../../../utils/debounce.js'
import FilterSelect from './FilterSelect.jsx';
import { useEffect } from 'react';
import ProductTable from './ProductTable.jsx';
import EditProductModal from './EditProductModal.jsx';
import DeleteProductModal from './DeleteProductModal.jsx';
import { getPages } from '../../../utils/getPage.js';
import Loader from '../../../utils/Loader.jsx';
import { useShopContext } from '../../../context/ShopContext.jsx';


const cate = [
    { label: "All Categories", value: '' },
    { label: "Electronics", value: 'Electronics' },
    { label: "Groceries", value: "Groceries" },
    { label: "Clothing", value: "Clothing" },
    { label: "Home", value: "Home" },
    { label: "Beauty", value: "Beauty" },
]


const STOCK = [
    { label: "All", value: '' },
    { label: "Instock", value: "in" },
    { label: "Lowstock", value: "low" },
    { label: "Out of Stock", value: "out" }
]

const SORT_OPTIONS = [
    { label: "Default", value: '' },
    { label: "Price: Low to High", value: 'price_asc' },
    { label: "Price: High to Low", value: 'price_desc' },
    { label: "Latest", value: 'latest' },
    { label: "Oldest", value: 'oldest' },
    { label: "Qty in Stock: Low to High", value: 'qty_asc' },
    { label: "Qty in Stock: High to Low", value: 'qty_desc' },

];



export default function ManageProduct() {


    //Pagination page
    const [page, setPage] = useState(1)

    // Search
    const [search, setSearch] = useState("")
    const [searchPage, setSearchPage] = useState(1)


    const debounceQuery = useDebounce(search, 500)

    const [category, setCategory] = useState({ label: "All Categories", value: "" });
    const [stock, setStock] = useState({ label: "All", value: '' });
    const [sort, setSort] = useState({ label: "Default", value: '' });




    useEffect(() => { // This ensures the results  returned starts from page 1
        setPage(1);
    }, [search, category, stock, sort]);

    // State to set the product i want to manage
    const [managingProduct, setManagingProduct] = useState(null);

    // State to set the product i want to edit
    const [editingProduct, setEditingProduct] = useState(null)

    const [deleteProduct, setDeleteProduct] = useState(false)
    const [productToDeleteID, setProductToDeleteID] = useState(null)

    const closeDelete = () => {
        setDeleteProduct(false);
        setProductToDeleteID(null)
    }


    

    const { currentShop } = useShopContext()
  

    //Fetch products from server

    const { getProducts, getProductsError, getProductsLoading } = useGetAllProducts({
        currentShop: currentShop?._id,
        page,
        search: debounceQuery,
        category: category.value,
        stock: stock.value,
        sort: sort.value
    })




    return (
        <div>

            <div className='mb-8'>
                <h1 className='text-xl   font-semibold'> Manage Product</h1>
                <p className='text-sm '>Fill in the details below to add a new product to your inventory.</p>
            </div>

            <div className=' flex flex-col gap-4 xl:flex-row  '>

                {/*Search Bar */}
                <SearchBar setSearch={setSearch} />

                <div className=' flex  flex-wrap gap-4'>
                    <FilterSelect
                        icon={<HiOutlineTag className="text-base" />}
                        label="Category"
                        selectLabel={category.label}
                        value={category.value}
                        options={cate}
                        onChange={setCategory}
                    />
                    <FilterSelect
                        icon={<HiOutlineCube className="text-base" />}
                        label="Stock"
                        selectLabel={stock.label}
                        value={stock.value}
                        options={STOCK}
                        onChange={setStock}
                    />
                    <FilterSelect
                        icon={<HiSelector className="text-base" />}
                        label="Sort"
                        selectLabel={sort.label}
                        value={sort.value}
                        options={SORT_OPTIONS}
                        onChange={setSort}
                    />
                    <div className='  hidden'>
                        <Link to={'/dashboard/add-product'}
                            className='bg-blue-500  text-white px-2 py-2 text-sm rounded-md inline-flex items-center'><FaPlus className='mr-2' /> Add Product</Link>

                    </div>
                </div>
            </div>

            <div>
                <h1 className='text-center my-10'></h1>

                {/*Products Table */}
                <div style={{ overflowX: "auto" }}>
                    {getProductsLoading ?

                        (
                            <Loader />
                        ) :

                        (
                            <ProductTable productData={getProducts?.data}
                                setManagingProduct={setManagingProduct}
                                setEditingProduct={setEditingProduct}
                                setDeleteProduct={setDeleteProduct}
                                setDeleteID={setProductToDeleteID}
                            />
                        )}



                    {/*Pagination buttons */}
                    {getProducts?.data?.length > 0 &&
                        <div className='flex justify-between  w-full items-center px-4 mt-6'>

                            <p className='text-xs'>{page} of {getProducts?.pagination?.totalPages} pages</p>

                            <div className=' flex items-center border rounded-md border-gray-300'>
                                <button onClick={() => setPage((p) => p - 1)} disabled={page === 1}
                                    className={`${page === 1 ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}  h-6 min-w-6 px-3 inline-flex
                            items-center justify-center gap-1.5 border-r border-gray-300 text-xs`}>
                                    <FaChevronLeft /> Previous
                                </button>

                                {/*Single Page Buttons */}
                                {getPages(page, getProducts?.pagination?.totalPages).map((p, i) =>
                                    p === '...'
                                        ? <span key={`dots-${i}`} className="dots">...</span>
                                        : <button
                                            key={p}
                                            className={` cursor-pointer h-7 min-w-7 border-r border-gray-300  text-xs ${page === p ? 'bg-blue-500 text-white' : ''}`}
                                            onClick={() => setPage(p)}
                                        >
                                            {p}
                                        </button>
                                )}


                                <button onClick={() => setPage((p) => p + 1)} disabled={page === getProducts?.pagination?.totalPages}
                                    className={`${page === getProducts?.pagination?.totalPages ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}  h-7 min-w-7 px-3 inline-flex
                            items-center justify-center gap-1.5 text-xs`}
                                >Next <FaChevronRight /></button>
                            </div>


                        </div>
                    }
                </div>
            </div>




            {/*Modal: NB: I should have used useCallback but i did not bcos the component was conditinally rendered */}

            {managingProduct && (
                <ManageStockModal
                    product={managingProduct}
                    onClose={() => setManagingProduct(null)}

                />
            )}
            {/*Edit Product */}
            {editingProduct && (
                <EditProductModal
                    product={editingProduct}
                    onClose={() => setEditingProduct(null)}
                    currentShop={currentShop?._id}
                />
            )}

            {/*Delete product */}
            {
                deleteProduct && (
                    <DeleteProductModal
                        closeDelete={closeDelete}
                        productID={productToDeleteID}
                        currentShop={currentShop?._id}
                    />
                )
            }

        </div>
    )
}
