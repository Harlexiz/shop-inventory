import React from 'react'

export default function InfoItem({ label, value }) {
    return (
        <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                {label}
            </p>

            <p className="mt-1 text-xs font-medium text-gray-800">
                {value || "-"}
            </p>
        </div>
    )
}
