import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import LogoImg from '../assets/images/campus.jpg' // small decorative logo; replace if needed

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={LogoImg} alt="Riverdale" className="h-10 w-10 object-cover rounded-md shadow-sm" />
          <div>
            <div className="text-lg font-extrabold tracking-tight">Riverdale</div>
            <div className="text-xs text-gray-500 -mt-0.5">Design · Education · Innovation</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-sky-600 font-semibold' : 'text-gray-700 hover:text-sky-600'}>Home</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'text-sky-600 font-semibold' : 'text-gray-700 hover:text-sky-600'}>About</NavLink>
          <NavLink to="/admissions" className={({isActive}) => isActive ? 'text-sky-600 font-semibold' : 'text-gray-700 hover:text-sky-600'}>Admissions</NavLink>
          <NavLink to="/departments" className={({isActive}) => isActive ? 'text-sky-600 font-semibold' : 'text-gray-700 hover:text-sky-600'}>Departments</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'text-sky-600 font-semibold' : 'text-gray-700 hover:text-sky-600'}>Contact</NavLink>
        </nav>

        <div className="md:hidden">
          {/* simple mobile menu using details/summary */}
          <details className="relative">
            <summary className="px-3 py-2 rounded-md text-sm bg-gray-100 cursor-pointer">Menu</summary>
            <div className="absolute right-0 mt-2 w-44 bg-white rounded-md shadow-lg p-2 flex flex-col">
              <Link className="p-2 text-sm hover:bg-gray-50" to="/">Home</Link>
              <Link className="p-2 text-sm hover:bg-gray-50" to="/about">About</Link>
              <Link className="p-2 text-sm hover:bg-gray-50" to="/admissions">Admissions</Link>
              <Link className="p-2 text-sm hover:bg-gray-50" to="/departments">Departments</Link>
              <Link className="p-2 text-sm hover:bg-gray-50" to="/contact">Contact</Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
