import React from 'react'
import HeroImg from '../assets/images/hero.jpg' // replace file as needed

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl" data-aos="fade-up">
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="badge mb-4 inline-block">Admissions Open</div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">A modern place for curious minds</h1>
            <p className="mt-4 text-gray-600 max-w-xl">
              Riverdale blends rigorous academics with creative thinking and real-world projects. Showcase-ready programs, expert faculty, and a lively campus culture.
            </p>

            <div className="mt-6 flex gap-4">
              <a href="/admissions" className="inline-flex items-center gap-3 px-5 py-3 bg-sky-600 text-white rounded-lg shadow-md hover:bg-sky-500">Apply now</a>
              <a href="/departments" className="inline-flex items-center gap-3 px-5 py-3 border rounded-lg hover:bg-gray-50">Explore programs</a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="glass p-4">
                <div className="text-sm text-gray-500">Students</div>
                <div className="text-xl font-bold">8,200+</div>
              </div>
              <div className="glass p-4">
                <div className="text-sm text-gray-500">Programs</div>
                <div className="text-xl font-bold">32</div>
              </div>
              <div className="glass p-4">
                <div className="text-sm text-gray-500">Research</div>
                <div className="text-xl font-bold">120+</div>
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img src={HeroImg} alt="Campus" className="w-full h-[420px] object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative gradient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-tr from-slate-50 via-white to-white"></div>
    </section>
  )
}
