import React from 'react'

export default function ProgramCard({ image, title, desc, color = 'bg-white' }) {
  return (
    <div className="border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
      <div className="h-40 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <div className="text-lg font-semibold">{title}</div>
        <div className="text-sm text-gray-600 mt-1">{desc}</div>
      </div>
    </div>
  )
}
