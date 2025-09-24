'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">JIU</span>
            </div>
            <div>
              <span className="font-bold text-gray-900 text-lg">JIU</span>
              <span className="text-primary-600 text-sm block">International University</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/programs" className="text-gray-700 hover:text-primary-600 font-medium">
              Programs
            </Link>
            <Link href="/admissions" className="text-gray-700 hover:text-primary-600 font-medium">
              Admissions
            </Link>
            <Link href="/faculty" className="text-gray-700 hover:text-primary-600 font-medium">
              Faculty
            </Link>
            <Link href="/campus" className="text-gray-700 hover:text-primary-600 font-medium">
              Campus Life
            </Link>
            <Link href="/news" className="text-gray-700 hover:text-primary-600 font-medium">
              News
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary-600 font-medium">
              Contact
            </Link>
            <Link href="/apply" className="btn-primary">
              Apply Now
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 relative">
              <span className={`absolute block h-0.5 w-6 bg-gray-600 transform transition duration-300 ease-in-out ${isMenuOpen ? 'rotate-45 translate-y-2.5' : 'translate-y-0'}`} />
              <span className={`absolute block h-0.5 w-6 bg-gray-600 transform transition duration-300 ease-in-out translate-y-2 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`absolute block h-0.5 w-6 bg-gray-600 transform transition duration-300 ease-in-out translate-y-4 ${isMenuOpen ? '-rotate-45 -translate-y-2.5' : 'translate-y-0'}`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/programs" 
                className="text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Programs
              </Link>
              <Link 
                href="/admissions" 
                className="text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Admissions
              </Link>
              <Link 
                href="/faculty" 
                className="text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Faculty
              </Link>
              <Link 
                href="/campus" 
                className="text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Campus Life
              </Link>
              <Link 
                href="/news" 
                className="text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                News
              </Link>
              <Link 
                href="/contact" 
                className="text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link 
                href="/apply" 
                className="btn-primary inline-block text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}