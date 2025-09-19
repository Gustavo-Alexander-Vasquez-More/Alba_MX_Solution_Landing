import React, { useState } from 'react'

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav className="bg-[#051637] shadow-lg sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 sm:h-24 md:h-28">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center group cursor-pointer">
            <div className="relative">
              <img 
                className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto transition-transform duration-300 group-hover:scale-105 drop-shadow-lg" 
                src="/logoNav.png" 
                alt="Alba MX Solutions" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a 
                href="#inicio" 
                className="text-white hover:text-blue-300 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Inicio
              </a>
              <a 
                href="#servicios" 
                className="text-white hover:text-blue-300 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Servicios
              </a>
              <a 
                href="#nosotros" 
                className="text-white hover:text-blue-300 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Nosotros
              </a>
              <a 
                href="#proyectos" 
                className="text-white hover:text-blue-300 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Proyectos
              </a>
              <a 
                href="#contacto" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Contacto
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-blue-300 inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-colors duration-200"
              aria-expanded={isMenuOpen}
              aria-label="Menú de navegación"
            >
              <span className="sr-only">Abrir menú principal</span>
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-[#051637] border-t border-blue-800/50 backdrop-blur-sm">
          <a 
            href="#inicio" 
            onClick={closeMenu}
            className="text-white hover:text-blue-300 hover:bg-blue-900/20 block px-3 py-3 rounded-md text-base font-medium transition-all duration-200 active:bg-blue-800/30"
          >
            Inicio
          </a>
          <a 
            href="#servicios" 
            onClick={closeMenu}
            className="text-white hover:text-blue-300 hover:bg-blue-900/20 block px-3 py-3 rounded-md text-base font-medium transition-all duration-200 active:bg-blue-800/30"
          >
            Servicios
          </a>
          <a 
            href="#nosotros" 
            onClick={closeMenu}
            className="text-white hover:text-blue-300 hover:bg-blue-900/20 block px-3 py-3 rounded-md text-base font-medium transition-all duration-200 active:bg-blue-800/30"
          >
            Nosotros
          </a>
          <a 
            href="#proyectos" 
            onClick={closeMenu}
            className="text-white hover:text-blue-300 hover:bg-blue-900/20 block px-3 py-3 rounded-md text-base font-medium transition-all duration-200 active:bg-blue-800/30"
          >
            Proyectos
          </a>
          <a 
            href="#contacto" 
            onClick={closeMenu}
            className="bg-blue-600 hover:bg-blue-700 text-white block px-3 py-3 rounded-md text-base font-medium transition-all duration-200 mt-2 active:bg-blue-800"
          >
            Contacto
          </a>
        </div>
      </div>
    </nav>
  )
}
