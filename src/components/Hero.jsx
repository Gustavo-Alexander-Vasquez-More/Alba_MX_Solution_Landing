import React from 'react'

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen bg-gradient-to-br from-[#051637] via-[#0a2351] to-[#0f346b] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="min-h-screen flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
            
            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-blue-600/20 text-blue-300 rounded-full text-sm font-medium border border-blue-500/30">
                  🚀 Soluciones Informáticas Profesionales
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Transformamos tus 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  {" "}ideas digitales{" "}
                </span>
                en realidad
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
                Desarrollamos software web personalizado y ofrecemos 
                <span className="text-green-400 font-medium"> sistemas listos para usar</span> que puedes implementar inmediatamente. 
                También creamos landing pages profesionales y nos encargamos de todo: desde el dominio y hosting hasta el diseño final. 
                <span className="text-blue-300 font-medium"> Tu proyecto, nuestra especialidad.</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a 
                  href="#contacto" 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Empezar mi proyecto
                </a>
                <a 
                  href="#servicios" 
                  className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
                >
                  Ver servicios
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-blue-800/30">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">100%</div>
                  <div className="text-gray-400 text-sm">Te escuchamos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">360°</div>
                  <div className="text-gray-400 text-sm">Contigo siempre</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">24/7</div>
                  <div className="text-gray-400 text-sm">A tu disposición</div>
                </div>
              </div>
            </div>

            {/* Right Column - Visual Elements */}
            <div className="relative lg:justify-self-end">
              <div className="relative">
                {/* Main illustration container */}
                <div className="relative w-full max-w-lg mx-auto">
                  {/* Floating cards representing services */}
                  <div className="relative h-96 lg:h-[500px]">
                    
                    {/* Software Development Card */}
                    <div className="absolute top-0 left-0 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg mb-4 flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                      </div>
                      <h3 className="text-white font-semibold mb-2">Desarrollo Web</h3>
                      <p className="text-gray-300 text-sm">Software personalizado</p>
                    </div>

                    {/* Systems for Sale Card */}
                    <div className="absolute top-16 right-0 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg mb-4 flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 011-1h1m0 0V3a2 2 0 011-1h2a2 2 0 011 1v1m0 0h1a2 2 0 011 1v2M9 7h6" />
                        </svg>
                      </div>
                      <h3 className="text-white font-semibold mb-2">Sistemas Listos</h3>
                      <p className="text-gray-300 text-sm">Soluciones inmediatas</p>
                    </div>

                    {/* Hosting Card */}
                    <div className="absolute bottom-16 left-0 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-300">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg mb-4 flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                        </svg>
                      </div>
                      <h3 className="text-white font-semibold mb-2">Hosting & Dominio</h3>
                      <p className="text-gray-300 text-sm">Servicio completo</p>
                    </div>

                    {/* Design Card */}
                    <div className="absolute bottom-0 right-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg mb-4 flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v11a2 2 0 01-2 2h-4zM7 21h7a2 2 0 002-2v-4a2 2 0 00-2-2H7m0-5h10a2 2 0 012 2v4a2 2 0 01-2 2H7" />
                        </svg>
                      </div>
                      <h3 className="text-white font-semibold mb-2">Diseño Profesional</h3>
                      <p className="text-gray-300 text-sm">UI/UX impactante</p>
                    </div>

                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
