import React, { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Crear mensaje para WhatsApp
    const whatsappMessage = `¡Hola! Me interesa trabajar con Alba MX Solutions.

*Mis datos:*
- Nombre: ${formData.name}
- Email: ${formData.email}
- Teléfono: ${formData.phone}
- Tipo de proyecto: ${formData.projectType}
- Presupuesto: ${formData.budget}

*Mensaje:*
${formData.message}

¡Espero su respuesta!`

    const encodedMessage = encodeURIComponent(whatsappMessage)
    const whatsappURL = `https://wa.me/529981234567?text=${encodedMessage}`
    window.open(whatsappURL, '_blank')
  }

  return (
    <section id="contacto" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            ¿Listo para empezar 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"> tu proyecto?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cuéntanos tu idea y te ayudamos a convertirla en realidad. 
            Respuesta garantizada en menos de 24 horas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Hablemos de tu proyecto
              </h3>
              <p className="text-lg text-gray-600 mb-8">
                Preferimos una conversación real antes que un formulario frío. 
                Contáctanos por tu medio favorito y platicamos sobre lo que necesitas.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              
              {/* WhatsApp */}
              <div className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.382"/>
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-1">WhatsApp (Recomendado)</h4>
                  <p className="text-gray-600 mb-2">La forma más rápida de contactarnos</p>
                  <a 
                    href="https://wa.me/529981234567?text=¡Hola!%20Me%20interesa%20trabajar%20con%20Alba%20MX%20Solutions.%20¿Podrían%20ayudarme?"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
                  >
                    +52 998 123 4567
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                  <p className="text-gray-600 mb-2">Para consultas más detalladas</p>
                  <a 
                    href="mailto:contacto@albamxsolutions.com"
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    contacto@albamxsolutions.com
                  </a>
                </div>
              </div>

              {/* Horarios */}
              <div className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-lg">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-1">Horarios de atención</h4>
                  <p className="text-gray-600">Lunes a Viernes: 9:00 AM - 7:00 PM (Hora de México)</p>
                  <p className="text-gray-600">Sábados: 10:00 AM - 2:00 PM</p>
                  <p className="text-sm text-gray-500 mt-1">*Respuesta garantizada en menos de 24 horas</p>
                </div>
              </div>

            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-r from-[#051637] to-[#0a2351] rounded-xl p-6 text-white">
              <h4 className="font-bold text-lg mb-3">¿Necesitas algo urgente?</h4>
              <p className="text-gray-300 mb-4">Para proyectos con fechas límite ajustadas, contáctanos directamente.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  href="https://wa.me/529981234567?text=¡Hola!%20Tengo%20un%20proyecto%20urgente.%20¿Pueden%20ayudarme?"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium text-center transition-colors duration-300"
                >
                  WhatsApp Urgente
                </a>
                <a 
                  href="tel:+529981234567"
                  className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-medium text-center transition-colors duration-300"
                >
                  Llamar ahora
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Cuéntanos sobre tu proyecto
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-300"
                  placeholder="Tu nombre completo"
                />
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-300"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-300"
                    placeholder="+52 999 123 4567"
                  />
                </div>
              </div>

              {/* Project Type */}
              <div>
                <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo de proyecto *
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  required
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-300"
                >
                  <option value="">Selecciona una opción</option>
                  <option value="Landing Page">Landing Page/Sitio Web</option>
                  <option value="Sistema Personalizado">Sistema Personalizado</option>
                  <option value="Sistema Listo">Sistema Listo para Usar</option>
                  <option value="E-commerce">Tienda en Línea</option>
                  <option value="Aplicación Web">Aplicación Web</option>
                  <option value="Mantenimiento">Mantenimiento/Soporte</option>
                  <option value="Consultoría">Consultoría Tecnológica</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              {/* Budget */}
              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                  Presupuesto estimado
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-300"
                >
                  <option value="">Selecciona un rango (opcional)</option>
                  <option value="$5,000 - $15,000 MXN">$5,000 - $15,000 MXN</option>
                  <option value="$15,000 - $30,000 MXN">$15,000 - $30,000 MXN</option>
                  <option value="$30,000 - $50,000 MXN">$30,000 - $50,000 MXN</option>
                  <option value="$50,000 - $100,000 MXN">$50,000 - $100,000 MXN</option>
                  <option value="Más de $100,000 MXN">Más de $100,000 MXN</option>
                  <option value="Por definir">Por definir</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Cuéntanos sobre tu proyecto *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-300 resize-none"
                  placeholder="Describe tu proyecto, objetivos, funcionalidades que necesitas, fechas importantes, etc. Mientras más detalles nos compartas, mejor podremos ayudarte."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Enviar por WhatsApp 🚀
              </button>

              <p className="text-sm text-gray-500 text-center">
                Al enviar este formulario, tus datos se compartirán directamente por WhatsApp. 
                No almacenamos información personal.
              </p>
            </form>
          </div>

        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Respuesta Garantizada</h4>
            <p className="text-gray-600">Te respondemos en menos de 24 horas, incluso los fines de semana.</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">100% Confidencial</h4>
            <p className="text-gray-600">Tu información y tu proyecto están completamente seguros con nosotros.</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Cotización Rápida</h4>
            <p className="text-gray-600">Recibe una cotización personalizada en tu primera conversación.</p>
          </div>
        </div>

      </div>
    </section>
  )
}