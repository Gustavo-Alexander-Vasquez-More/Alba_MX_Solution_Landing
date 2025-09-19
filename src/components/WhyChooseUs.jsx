import React from 'react'

export default function WhyChooseUs() {
  return (
    <section id="nosotros" className="py-20 bg-gradient-to-br from-[#051637] via-[#0a2351] to-[#0f346b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            ¿Por qué elegir
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"> Alba MX Solutions?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Más que una empresa de desarrollo, somos tu socio tecnológico. 
            Conoce las razones por las que nuestros clientes confían en nosotros.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Te Escuchamos Realmente */}
          <div className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-3">100% Te Escuchamos</h3>
                <p className="text-gray-300 leading-relaxed">
                  No somos una fábrica de sitios web. Cada proyecto comienza con una conversación real 
                  donde entendemos tu negocio, tus objetivos y tus necesidades específicas. Tu idea 
                  importa y la convertimos en realidad.
                </p>
              </div>
            </div>
          </div>

          {/* Servicio Integral */}
          <div className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-3">Todo Incluido, Sin Sorpresas</h3>
                <p className="text-gray-300 leading-relaxed">
                  Nos encargamos de absolutamente todo: compramos tu dominio, configuramos el hosting, 
                  desarrollamos tu proyecto y lo subimos funcionando. Tú solo te enfocas en tu negocio, 
                  nosotros en la tecnología.
                </p>
              </div>
            </div>
          </div>

          {/* Contigo Siempre */}
          <div className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-3">Contigo en Todo el Proceso</h3>
                <p className="text-gray-300 leading-relaxed">
                  Desde la primera idea hasta que tu proyecto esté funcionando perfectamente. 
                  Te mantenemos informado en cada paso, resolvemos tus dudas y estamos disponibles 
                  cuando nos necesites.
                </p>
              </div>
            </div>
          </div>

          {/* Soluciones Rápidas */}
          <div className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-3">Soluciones Inmediatas</h3>
                <p className="text-gray-300 leading-relaxed">
                  ¿Necesitas algo rápido? Tenemos sistemas listos para usar que puedes implementar 
                  inmediatamente. O si prefieres algo personalizado, trabajamos eficientemente 
                  para entregarte resultados en tiempo récord.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Stats Section */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 lg:p-12 border border-white/10 mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Nuestro compromiso en números
            </h3>
            <p className="text-lg text-gray-300">
              Estos son los valores que nos definen y por los que trabajamos cada día
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">100%</div>
              <div className="text-gray-300 text-lg mb-2">Te escuchamos</div>
              <div className="text-gray-400 text-sm">Cada proyecto empieza contigo</div>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">360°</div>
              <div className="text-gray-300 text-lg mb-2">Servicio completo</div>
              <div className="text-gray-400 text-sm">Desde la idea hasta la implementación</div>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">24/7</div>
              <div className="text-gray-300 text-lg mb-2">A tu disposición</div>
              <div className="text-gray-400 text-sm">Cuando nos necesites, ahí estaremos</div>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-orange-400 mb-2">0</div>
              <div className="text-gray-300 text-lg mb-2">Complicaciones</div>
              <div className="text-gray-400 text-sm">Nosotros nos encargamos de todo</div>
            </div>
          </div>
        </div>

        {/* Testimonial Style Section */}
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-8 lg:p-12 border border-white/20">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
              </svg>
            </div>
            <blockquote className="text-xl lg:text-2xl font-medium text-white mb-6 leading-relaxed">
              "En Alba MX Solutions no solo desarrollamos tecnología, 
              <span className="text-blue-300"> construimos relaciones</span>. 
              Tu éxito es nuestro éxito, y trabajamos cada día para asegurar que tu proyecto 
              no solo funcione, sino que <span className="text-purple-300">supere tus expectativas</span>."
            </blockquote>
            <div className="text-gray-300">
              <div className="font-semibold">Alba MX Solutions Team</div>
              <div className="text-sm">Comprometidos con tu éxito digital</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-white mb-4">
            ¿Listo para trabajar con nosotros?
          </h3>
          <p className="text-lg text-gray-300 mb-8">
            Únete a los clientes que ya confían en Alba MX Solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Empezar mi proyecto
            </button>
            <button className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
              Ver nuestros sistemas listos
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}