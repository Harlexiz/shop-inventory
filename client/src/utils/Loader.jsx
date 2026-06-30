import React from 'react'

export default function Loader({message}) {
    return (
        <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-3 border-slate-200 border-t-slate-600 rounded-full animate-spin" />
            <p className="text-sm text-slate-500">Loading {message}...</p>
        </div>
    )
}
