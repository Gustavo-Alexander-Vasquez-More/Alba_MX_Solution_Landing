import React, { useState } from 'react'

export default function Footer() {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false)

  return (
    <>
      <footer className="bg-[#051637] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo y Descripción */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-4">
                <img 
                  className="mr-4 w-[20%]" 
                  src="/logo.png" 
                  alt="Alba MX Solutions" 
                />
              </div>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Alba MX Solutions - Soluciones tecnológicas innovadoras para impulsar tu negocio. 
                Comprometidos con la excelencia y la satisfacción de nuestros clientes.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-blue-300 transition-colors duration-200">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-blue-300 transition-colors duration-200">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-blue-300 transition-colors duration-200">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-blue-300 transition-colors duration-200">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.748.099.118.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.758-1.378l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Enlaces Rápidos */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#inicio" className="text-gray-300 hover:text-blue-300 transition-colors duration-200">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="text-gray-300 hover:text-blue-300 transition-colors duration-200">
                    Servicios
                  </a>
                </li>
                <li>
                  <a href="#nosotros" className="text-gray-300 hover:text-blue-300 transition-colors duration-200">
                    Nosotros
                  </a>
                </li>
                <li>
                  <a href="#proyectos" className="text-gray-300 hover:text-blue-300 transition-colors duration-200">
                    Proyectos
                  </a>
                </li>
              </ul>
            </div>

            {/* Contacto */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contacto</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-300">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"/>
                  </svg>
                  info@albamxsolutions.com
                </li>
                <li className="flex items-center text-gray-300">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.2c.27-.27.35-.67.24-1.02C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z"/>
                  </svg>
                  +52 (55) 1234-5678
                </li>
                <li className="flex items-start text-gray-300">
                  <svg className="w-5 h-5 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  Ciudad de México, México
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-blue-800 bg-[#041530]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                © 2025 Alba MX Solutions. Todos los derechos reservados.
              </p>
              <div className="flex space-x-6 mt-2 md:mt-0">
                <button 
                  onClick={() => setShowPrivacyModal(true)}
                  className="text-gray-400 hover:text-blue-300 text-sm transition-colors duration-200 cursor-pointer"
                >
                  Política de Privacidad
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal de Política de Privacidad */}
      {showPrivacyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header del Modal */}
              <div className="flex justify-between items-center mb-6 border-b pb-4">
                <h2 className="text-2xl font-bold text-gray-900">Política de Privacidad</h2>
                <button
                  onClick={() => setShowPrivacyModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>

              {/* Contenido */}
              <div className="space-y-6 text-gray-700">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">🔒 Tu privacidad es nuestra prioridad</h3>
                  <p className="leading-relaxed">
                    En Alba MX Solutions respetamos completamente tu privacidad. Esta política explica de manera 
                    clara y transparente cómo manejamos tu información.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">📧 Información que recopilamos</h3>
                  <ul className="space-y-2 list-disc list-inside">
                    <li><strong>Información de contacto:</strong> Solo cuando tú decides compartirla (nombre, email, teléfono)</li>
                    <li><strong>Información del proyecto:</strong> Detalles que nos compartes sobre tu proyecto o negocio</li>
                    <li><strong>Cookies técnicas:</strong> Solo las necesarias para que el sitio web funcione correctamente</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">✅ Lo que SÍ hacemos</h3>
                  <ul className="space-y-2 list-disc list-inside text-green-700">
                    <li>Usamos tu información solo para responderte y desarrollar tu proyecto</li>
                    <li>Mantenemos tu información completamente segura</li>
                    <li>Te mantenemos informado sobre el progreso de tu proyecto</li>
                    <li>Respetamos tu decisión de no recibir comunicaciones</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">❌ Lo que NO hacemos</h3>
                  <ul className="space-y-2 list-disc list-inside text-red-600">
                    <li>NO vendemos tu información a terceros</li>
                    <li>NO enviamos spam o emails no solicitados</li>
                    <li>NO compartimos tus datos con otras empresas</li>
                    <li>NO usamos cookies de seguimiento o publicidad</li>
                    <li>NO almacenamos información innecesaria</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">🍪 Sobre las cookies</h3>
                  <p className="leading-relaxed">
                    Solo utilizamos cookies técnicas básicas que son necesarias para el funcionamiento del sitio web 
                    (como recordar preferencias de idioma o mantener la sesión). No usamos cookies de seguimiento, 
                    analíticas o publicitarias.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">📞 Comunicación directa</h3>
                  <p className="leading-relaxed">
                    Cuando nos contactas por WhatsApp o email, la comunicación es directa entre tú y nosotros. 
                    No pasa por sistemas automatizados ni se almacena en bases de datos masivas.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">🔧 Tus derechos</h3>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Puedes solicitar que eliminemos toda tu información en cualquier momento</li>
                    <li>Puedes solicitar una copia de la información que tenemos sobre ti</li>
                    <li>Puedes corregir cualquier información incorrecta</li>
                    <li>Puedes retirar tu consentimiento en cualquier momento</li>
                  </ul>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">💬 ¿Tienes dudas?</h3>
                  <p className="text-blue-800">
                    Si tienes cualquier pregunta sobre tu privacidad o quieres ejercer alguno de tus derechos, 
                    contáctanos directamente por WhatsApp o email. Responderemos de manera clara y rápida.
                  </p>
                </div>

                <div className="text-sm text-gray-500 border-t pt-4">
                  <p>Última actualización: 19 de septiembre de 2025</p>
                  <p>Esta política puede actualizarse ocasionalmente para mantenerse clara y transparente.</p>
                </div>
              </div>

              {/* Footer del Modal */}
              <div className="flex justify-end mt-8 pt-4 border-t">
                <button
                  onClick={() => setShowPrivacyModal(false)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200"
                >
                  Entendido
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
