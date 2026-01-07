import React from 'react'

export default function Admissions() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-bold">Admissions</h2>
        <p className="mt-3 text-gray-600">We welcome students with a passion for learning. Below are quick links to the main steps.</p>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border">
            <div className="text-sm text-gray-500">Step 1</div>
            <div className="font-semibold">Choose a program</div>
            <p className="text-gray-600 mt-2">Explore our undergraduate and graduate programs.</p>
          </div>

          <div className="p-4 rounded-lg border">
            <div className="text-sm text-gray-500">Step 2</div>
            <div className="font-semibold">Prepare documents</div>
            <p className="text-gray-600 mt-2">Transcripts, recommendation letters, and portfolio (if applicable).</p>
          </div>

          <div className="p-4 rounded-lg border">
            <div className="text-sm text-gray-500">Step 3</div>
            <div className="font-semibold">Submit application</div>
            <p className="text-gray-600 mt-2">Apply through our online form (static demo link here).</p>
          </div>
        </div>

        <div className="mt-6">
          <a href="#" className="inline-block px-6 py-3 bg-sky-600 text-white rounded-lg">Apply now</a>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="text-xl font-semibold">Scholarships & Aid</h3>
        <p className="mt-2 text-gray-600">Merit-based scholarships, need-based aid and assistantships are available for qualifying students.</p>
      </div>
    </div>
  )
}
