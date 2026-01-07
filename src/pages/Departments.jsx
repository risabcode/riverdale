import React from 'react'
import deptImg from '../assets/images/dept-1.jpg'

const departments = [
  { id: 1, name: 'Computer Science', desc: 'AI, Systems, Software', head: 'Prof. N. Patel' },
  { id: 2, name: 'Business', desc: 'Management, Analytics', head: 'Dr. S. Mehta' },
  { id: 3, name: 'Biology', desc: 'Research & Lab work', head: 'Dr. L. Gomes' },
  { id: 4, name: 'Mathematics', desc: 'Pure & Applied', head: 'Prof. R. Singh' },
]

export default function Departments() {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        {departments.map(d => (
          <div key={d.id} className="bg-white p-4 rounded-2xl shadow hover:shadow-md transition">
            <div className="h-36 overflow-hidden rounded-lg">
              <img src={deptImg} alt={d.name} className="w-full h-full object-cover" />
            </div>
            <div className="mt-4">
              <div className="text-lg font-semibold">{d.name}</div>
              <div className="text-sm text-gray-500">{d.desc}</div>
              <div className="text-sm text-gray-600 mt-2">Head: {d.head}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
