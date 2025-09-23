import React from 'react'

export default function ProjectShowCase() {
  return (
    <section id="proyectos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Nuestros Proyectos
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"> Destacados</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce algunos de los proyectos que hemos desarrollado. Desde sistemas listos para usar 
            hasta sitios web completamente personalizados.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Sistema de Rifas */}
          <div className="group bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            {/* Image */}
            <div className="mb-6 rounded-xl overflow-hidden">
              <img 
                src="/rifatela.png" 
                alt="Sistema de Rifas" 
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <div className="mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 0v1m0 0V6a2 2 0 112 0v1m0 0V9a2 2 0 11-2 0v8a2 2 0 11-2 0V9a2 2 0 112 0v1"/>
                </svg>
              </div>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
                💳 Sistema por Suscripción
              </span>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Sistema de Sorteos Online</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Sistema completo para gestionar tus propios sorteos online con suscripción mensual. 
              Incluye panel administrativo, configuración del sistema, compra de boletos y sorteador 
              aleatorio. Paga solo por el tiempo que lo uses.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Panel administrativo y configuración
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Sistema de compra de boletos
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Suscripción mensual accesible
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                Ver Demo
              </button>
              <a href="#contacto" className="px-4 py-3 border border-green-600 text-green-600 hover:bg-green-600 hover:text-white rounded-lg font-semibold transition-all duration-300 text-center">
                Solicitar
              </a>
            </div>
          </div>

          {/* Landing Page Xicalango */}
          <div className="group bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            {/* Image */}
            <div className="mb-6 rounded-xl overflow-hidden">
              <img 
                src="/xicalango.png" 
                alt="Landing Page Xicalango" 
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <div className="mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
                </svg>
              </div>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                🎨 Landing Page Profesional
              </span>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Web Xicalango</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Landing page profesional para Xicalango, empresa especializada en paisajismo realístico. 
              Diseñan ambientes estilo paisajístico, realizan tareas de jardinería y decoración de eventos. 
              Sitio web optimizado para mostrar sus servicios y atraer clientes.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Galería de proyectos paisajísticos
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Secciones de servicios especializados
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Diseño responsive y profesional
              </div>
            </div>
            
            <div className="flex gap-3">
              <a target='_blank' href='http://xicalango.com' className="flex-1 bg-gradient-to-r text-center justify-center items-center from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                Ver Sitio
              </a>
              <a href="#contacto" className="px-4 py-3 border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg font-semibold transition-all duration-300 text-center">
                Solicitar Similar
              </a>
            </div>
          </div>

          {/* Tienda RentaMe Carmen */}
          <div className="group bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            {/* Image */}
            <div className="mb-6 rounded-xl overflow-hidden">
              <img 
                src="/rentame.png" 
                alt="Tienda RentaMe Carmen" 
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <div className="mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                </svg>
              </div>
              <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
                � Catálogo Digital
              </span>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-4">RentaMe Carmen</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Plataforma web para renta y venta de equipos. Los clientes consultan disponibilidad 
              y precios directamente por WhatsApp. Incluye gestión administrativa para agregar 
              y organizar todo el inventario de equipos.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 text-purple-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Catálogo con consulta por WhatsApp
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 text-purple-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Gestión administrativa de equipos
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 text-purple-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Renta y venta de productos
              </div>
            </div>
            
            <div className="flex gap-3">
              <a target='_blank' href='http://rentamecarmen.com.mx' className="flex-1 text-center items-center justify-center bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                Ver Sitio
              </a>
              <a href="#contacto" className="px-4 py-3 border border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white rounded-lg font-semibold transition-all duration-300 text-center">
                Solicitar Similar
              </a>
            </div>
          </div>

        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            ¿Te gustó alguno de nuestros proyectos? ¿Necesitas algo similar?
          </p>
          <a href="#contacto" className="inline-block bg-gradient-to-r from-[#051637] to-blue-700 hover:from-[#041426] hover:to-blue-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Hablemos de tu proyecto
          </a>
        </div>
      </div>
    </section>
  )
}
