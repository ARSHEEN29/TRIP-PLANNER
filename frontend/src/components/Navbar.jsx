import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Compass, User, Bookmark } from 'lucide-react'

const Navbar = () => {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="glass sticky top-4 mx-4 rounded-2xl z-50 mb-8 border-none px-6 py-4 flex items-center justify-between shadow-sm">
      <Link to="/" className="flex items-center space-x-2">
        <div className="bg-primary-600 p-1.5 rounded-lg text-white">
          <Compass className="w-6 h-6" />
        </div>
        <span className="text-xl font-bold font-heading">TripGen AI</span>
      </Link>

      <div className="hidden md:flex items-center space-x-8">
        <NavLink to="/planner" active={isActive('/planner')}>Plan Trip</NavLink>
        <NavLink to="/saved-trips" active={isActive('/saved-trips')}>Saved</NavLink>
        <NavLink to="/profile" active={isActive('/profile')}>Profile</NavLink>
      </div>

      <div className="flex items-center space-x-4">
        <button className="bg-slate-900 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors">
          Sign In
        </button>
      </div>
    </nav>
  )
}

const NavLink = ({ to, children, active }) => (
  <Link 
    to={to} 
    className={`text-sm font-medium transition-colors ${
      active ? 'text-primary-600' : 'text-slate-600 hover:text-primary-500'
    }`}
  >
    {children}
  </Link>
)

export default Navbar
