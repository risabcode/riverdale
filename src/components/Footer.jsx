import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-white to-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <div className="text-lg font-bold">Riverdale</div>
          <div className="text-sm text-gray-500">Design · Education · Innovation</div>
        </div>

        <div className="text-sm text-gray-600">
          © {new Date().getFullYear()} Riverdale. All rights reserved.
        </div>

        <div className="flex gap-3">
          <a href="#" aria-label="twitter" className="p-2 rounded-md hover:bg-gray-100"> {/* svg */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.92c-.64.29-1.33.49-2.06.58.74-.44 1.31-1.14 1.58-1.98-.69.4-1.46.68-2.28.83A3.59 3.59 0 0 0 12.5 8.66c0 .28.03.55.09.8-3-.15-5.66-1.6-7.45-3.8-.31.54-.49 1.17-.49 1.84 0 1.26.64 2.37 1.62 3.02-.6 0-1.17-.18-1.67-.46v.05c0 1.77 1.26 3.24 2.93 3.58-.31.08-.64.12-.98.12-.24 0-.47-.02-.7-.06.47 1.44 1.83 2.48 3.44 2.51A7.22 7.22 0 0 1 4 18.54a10.2 10.2 0 0 0 5.52 1.62c6.62 0 10.25-5.48 10.25-10.23v-.46c.7-.5 1.3-1.12 1.77-1.83-.64.29-1.34.48-2.06.57z"></path></svg>
          </a>
          <a href="#" aria-label="facebook" className="p-2 rounded-md hover:bg-gray-100">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.07C22 6.49 17.52 2 12 2S2 6.49 2 12.07c0 5 3.66 9.13 8.44 9.95v-7.05H7.9v-2.9h2.54V9.3c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34v7.05C18.34 21.2 22 17.07 22 12.07z"/></svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
