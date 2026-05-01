import React from 'react'
import { FaSearch } from 'react-icons/fa'

const SearchBar = React.memo( function SearchBar({setSearch, cl}) {
  return (
    <div className={`flex-1 h-9 border border-gray-300 rounded-sm px-2 flex items-center ${cl}`}>
      <FaSearch />
      <input type="text" onChange={(e)=>setSearch(e.target.value)} 
      className=' outline-none w-full py-2 text-sm  px-2 border-gray-400' placeholder='Search product'
      />
    </div>
  )
})

export default SearchBar