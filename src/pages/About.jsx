import React from 'react'
import campus from '../assets/images/campus.jpg'

export default function About() {
  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl font-bold">About Riverdale</h2>
          <p className="mt-4 text-gray-600">
            Riverdale blends academic rigor with creative exploration. Our mission is to foster curious, kind and capable leaders.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border">
              <div className="text-sm text-gray-500">Founded</div>
              <div className="font-semibold">1965</div>
            </div>
            <div className="p-4 rounded-lg border">
              <div className="text-sm text-gray-500">Students</div>
              <div className="font-semibold">8,200+</div>
            </div>
            <div className="p-4 rounded-lg border">
              <div className="text-sm text-gray-500">Programs</div>
              <div className="font-semibold">32</div>
            </div>
            <div className="p-4 rounded-lg border">
              <div className="text-sm text-gray-500">Research grants</div>
              <div className="font-semibold">120+</div>
            </div>
          </div>
        </div>

        <div>
          <img src={campus} alt="Campus" className="rounded-2xl shadow-lg object-cover w-full h-80" />
        </div>
      </div>

      <section>
        <h3 className="text-2xl font-bold">Our approach</h3>
        <p className="mt-3 text-gray-600">Project-based learning, interdisciplinary collaboration, and community partnerships drive everything we do.</p>
      </section>
    </div>
  )
}
