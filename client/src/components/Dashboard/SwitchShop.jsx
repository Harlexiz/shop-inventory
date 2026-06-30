// components/ShopSwitcher.jsx
import { useState, useRef, useEffect } from "react";
import { } from "react-icons";
import { FaHome, FaChevronDown, FaCheck } from "react-icons/fa";
import { useShopContext } from "../../context/ShopContext";

export default function SwitchShop({ shops }) {
  const {setCurrentShop, currentShop} = useShopContext()
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-2 bg-slate-800 border border-gray-200 rounded-lg px-3 py-2 hover:border-gray-300 transition-colors cursor-pointer"
      >
        <div className="w-7 h-7 rounded-md bg-blue-50 flex items-center justify-center shrink-0">
          <FaHome size={14} className="text-blue-600" />
        </div>
        <div className="flex flex-col items-start">
          <span className="text-[10px] text-gray-400 leading-none">Current shop</span>
          <span className="text-xs font-medium text-white leading-tight mt-0.5">
            {currentShop?.name}
          </span>
        </div>
        <FaChevronDown
          size={14}
          className={`text-gray-400 ml-1 transition-transform duration-200 ${open ? "rotate-180" : ""
            }`}
        />
      </button>

      {open && (
        <div className="absolute top-[calc(100%+6px)] right-0 bg-slate-800 border border-gray-200 rounded-xl min-w-[220px] overflow-hidden z-50 shadow-sm">
          <div className="px-3 py-2 text-[10px] uppercase tracking-widest text-gray-400 border-b border-gray-100">
            Switch shop
          </div>
          {shops?.map((shop) => {
            const isActive = shop._id === currentShop._id;
            return (
              <div
                key={shop._id}
                onClick={() => { setCurrentShop(shop); setOpen(false); }}
                className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors ${isActive ? "" : ""
                  }`}
              >
                <div className="w-8 h-8 rounded-md bg-blue-50 flex items-center justify-center shrink-0">
                  <FaHome size={14} className="text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="text-xs font-medium text-white">{shop.name}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">{shop.location}</div>
                </div>
                {isActive && <FaCheck size={14} className="text-green-500" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}