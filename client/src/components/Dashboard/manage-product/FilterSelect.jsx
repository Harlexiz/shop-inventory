import React, { useState } from 'react'
import { HiOutlineChevronDown } from 'react-icons/hi';


export default function FilterSelect({ icon, label, value, options, onChange, selectLabel}) {

  const [show, setShow] = useState(false)
  
  return (
    <div className="relative flex items-center gap-2 px-4 py-2 h-9 bg-gray-200 border-4 border-gray-200 rounded-sm cursor-pointer hover:border-gray-300 transition-colors min-w-[160px] group">
      <span className="text-blue-500 shrink-0">{icon}</span>
      <div className="flex flex-col flex-1 overflow-hidden">
        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider leading-none">
          {label}
        </span>
        <span className="text-xs text-gray-800 truncate leading-tight mt-0.5">
          {selectLabel} 
        </span>
      </div>
      <HiOutlineChevronDown className="text-gray-400 shrink-0 text-sm group-hover:text-gray-600 transition-colors" />
      <select
        value={value}
        onChange={(e) => {
          const selected = options.find((item)=> item.value === e.target.value);
          onChange(selected)
        }}
        className="absolute inset-0 opacity-0 cursor-pointer w-full text-xs"
      >
        {options.map((opt) => (
          <option key={opt.label} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}