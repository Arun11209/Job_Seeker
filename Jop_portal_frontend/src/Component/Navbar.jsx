import React from 'react'
import { Briefcase, Home, Search, Bell, User, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Briefcase className="w-8 h-8 text-indigo-600" />
              <span className="ml-2 text-2xl font-bold text-gray-800">JobPortal</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-indigo-600 flex items-center gap-2 font-medium">
              <Home className="w-5 h-5" />
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-indigo-600 flex items-center gap-2 font-medium">
              <Search className="w-5 h-5" />
              Find Jobs
            </a>
            <a href="#" className="text-gray-700 hover:text-indigo-600 flex items-center gap-2 font-medium">
              <Bell className="w-5 h-5" />
              Notifications
            </a>
            <a href="#" className="text-gray-700 hover:text-indigo-600 flex items-center gap-2 font-medium">
              <User className="w-5 h-5" />
              Profile
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login" className="px-4 py-2 text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 font-medium">
              Sign In
            </Link>
            <Link to="/signup" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
              Sign Up
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-700">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <a href="#" className="text-gray-700 hover:text-indigo-600 flex items-center gap-2 py-2">
                <Home className="w-5 h-5" /> Home
              </a>
              <a href="#" className="text-gray-700 hover:text-indigo-600 flex items-center gap-2 py-2">
                <Search className="w-5 h-5" /> Find Jobs
              </a>
              <a href="#" className="text-gray-700 hover:text-indigo-600 flex items-center gap-2 py-2">
                <Bell className="w-5 h-5" /> Notifications
              </a>
              <a href="#" className="text-gray-700 hover:text-indigo-600 flex items-center gap-2 py-2">
                <User className="w-5 h-5" /> Profile
              </a>
              <button className="px-4 py-2 text-indigo-600 border border-indigo-600 rounded-lg">
                Sign In
              </button>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg">
                Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar