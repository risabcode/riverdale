import React from 'react'
import Hero from '../components/Hero'
import ProgramCard from '../components/ProgramCard'

import prog1 from '../assets/images/program-1.jpg'
import prog2 from '../assets/images/program-2.jpg'
import prog3 from '../assets/images/program-3.jpg'
import campus from '../assets/images/campus.jpg'
import test1 from '../assets/images/testimonial-1.jpg'
import faculty1 from '../assets/images/faculty-1.jpg'

export default function Home() {
  return (
    <div className="space-y-10">
      <Hero />

      {/* Programs */}
      <section data-aos="fade-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Programs</h2>
          <a href="/departments" className="text-sm text-sky-600 hover:underline">View all programs →</a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <ProgramCard image={prog1} title="Computer Science" desc="AI, Systems, Software engineering" />
          <ProgramCard image={prog2} title="Business & Management" desc="Entrepreneurship, Finance, Analytics" />
          <ProgramCard image={prog3} title="Biological Sciences" desc="Research-focused biology programs" />
        </div>
      </section>

      {/* Campus highlight */}
      <section className="rounded-2xl overflow-hidden" data-aos="fade-up">
        <div className="md:flex gap-6 items-center">
          <div className="md:w-1/2">
            <img src={campus} alt="Campus" className="w-full h-64 object-cover rounded-2xl shadow" />
          </div>
          <div className="md:w-1/2 bg-white p-6 rounded-2xl shadow">
            <div className="text-sm text-gray-500">Campus life</div>
            <h3 className="text-2xl font-semibold mt-2">A vibrant campus designed for learning</h3>
            <p className="mt-3 text-gray-600">
              Modern facilities, collaborative spaces, and a supportive community — Riverdale's campus is a launchpad for student growth.
            </p>
            <div className="mt-4">
              <a href="/about" className="inline-block px-4 py-2 border rounded-lg hover:bg-gray-50">Learn more</a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section data-aos="fade-up">
        <h3 className="text-xl font-bold mb-4">What students say</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl border shadow-sm">
            <div className="flex items-center gap-3">
              <img src={test1} alt="Student" className="h-12 w-12 rounded-full object-cover" />
              <div>
                <div className="font-semibold">Aisha K.</div>
                <div className="text-sm text-gray-500">Computer Science</div>
              </div>
            </div>
            <p className="mt-3 text-gray-600">"Great professors and hands-on projects — the campus community changed my outlook."</p>
          </div>

          <div className="p-5 rounded-2xl border shadow-sm">
            <div className="flex items-center gap-3">
              <img src={faculty1} alt="Student" className="h-12 w-12 rounded-full object-cover" />
              <div>
                <div className="font-semibold">Dr. Gomes</div>
                <div className="text-sm text-gray-500">Biology</div>
              </div>
            </div>
            <p className="mt-3 text-gray-600">"Collaborative research and modern labs — our students are leaders in research."</p>
          </div>

          <div className="p-5 rounded-2xl border shadow-sm flex flex-col justify-between">
            <div>
              <div className="font-semibold">Student Council</div>
              <div className="text-sm text-gray-500">Campus life</div>
            </div>
            <p className="mt-3 text-gray-600">"Clubs, events and support networks — there's always something happening on campus."</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white p-8" data-aos="zoom-in">
        <div className="md:flex md:items-center md:justify-between">
          <div>
            <div className="text-sm opacity-90">Ready to join?</div>
            <h4 className="text-2xl font-bold mt-2">Apply to Riverdale — shape your future</h4>
            <p className="mt-2 opacity-90 max-w-xl">Our rolling admissions and scholarship programs help talented students from everywhere.</p>
          </div>
          <div className="mt-4 md:mt-0">
            <a href="/admissions" className="inline-block px-6 py-3 bg-white text-sky-700 rounded-lg font-semibold shadow">Start your application</a>
          </div>
        </div>
      </section>
    </div>
  )
}
