import React from 'react'

export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-bold">Contact</h2>
        <p className="mt-2 text-gray-600">Questions about admissions, programs, or campus visits? Reach out.</p>

        <div className="mt-4 grid gap-3">
          <div className="flex items-start gap-3">
            <div className="text-sky-600">📍</div>
            <div>
              <div className="font-semibold">Address</div>
              <div className="text-gray-600">123 College Ave, Townsville</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="text-sky-600">✉️</div>
            <div>
              <div className="font-semibold">Email</div>
              <div className="text-gray-600">info@riverdale.edu</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="text-sky-600">📞</div>
            <div>
              <div className="font-semibold">Phone</div>
              <div className="text-gray-600">+1 555 123 4567</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="text-lg font-semibold">Send us a message</h3>
        <form className="mt-4 grid gap-3">
          <input className="p-3 border rounded-lg" placeholder="Your name" />
          <input className="p-3 border rounded-lg" placeholder="Your email" />
          <textarea className="p-3 border rounded-lg" rows="5" placeholder="How can we help?"></textarea>
          <button type="button" className="px-4 py-3 bg-sky-600 text-white rounded-lg">Send message</button>
        </form>
      </div>
    </div>
  )
}
