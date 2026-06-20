import React from 'react';
import { CheckCircle, Award, Clock, Users } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-24 bg-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(212, 175, 55, 0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                <span className="text-golden">Alonso G. & Asociados</span>
                <br />
                Su Defensa, Nuestra Misión
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Con más de 15 años de trayectoria en el derecho penal, nuestro estudio se especializa
                en brindar defensa legal de excelencia en casos penales complejos en todo el territorio
                de la Nación y Provincia de Buenos Aires.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Nuestro equipo de abogados penalistas altamente capacitados trabaja con dedicación
                absoluta para proteger los derechos de nuestros clientes, ofreciendo estrategias
                legales personalizadas y efectivas.
              </p>

              {/* Key Points */}
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-golden mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-1">Experiencia Comprobada</h4>
                    <p className="text-gray-400">Más de 500 casos exitosos en todas las instancias judiciales</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-golden mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-1">Enfoque Personalizado</h4>
                    <p className="text-gray-400">Cada caso es único y merece una estrategia adaptada</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-golden mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-1">Disponibilidad Total</h4>
                    <p className="text-gray-400">Atención inmediata ante situaciones de urgencia las 24 horas</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-golden/10 to-golden/5 backdrop-blur-sm border border-golden/30 rounded-xl p-8 hover:border-golden/50 transition-all duration-300 hover:transform hover:scale-105">
                <Award className="w-12 h-12 text-golden mb-4" />
                <p className="text-4xl font-bold text-white mb-2">15+</p>
                <p className="text-gray-300 text-sm">Años de Experiencia</p>
              </div>
              <div className="bg-gradient-to-br from-golden/10 to-golden/5 backdrop-blur-sm border border-golden/30 rounded-xl p-8 hover:border-golden/50 transition-all duration-300 hover:transform hover:scale-105">
                <Users className="w-12 h-12 text-golden mb-4" />
                <p className="text-4xl font-bold text-white mb-2">500+</p>
                <p className="text-gray-300 text-sm">Clientes Satisfechos</p>
              </div>
              <div className="bg-gradient-to-br from-golden/10 to-golden/5 backdrop-blur-sm border border-golden/30 rounded-xl p-8 hover:border-golden/50 transition-all duration-300 hover:transform hover:scale-105">
                <Clock className="w-12 h-12 text-golden mb-4" />
                <p className="text-4xl font-bold text-white mb-2">24/7</p>
                <p className="text-gray-300 text-sm">Atención Disponible</p>
              </div>
              <div className="bg-gradient-to-br from-golden/10 to-golden/5 backdrop-blur-sm border border-golden/30 rounded-xl p-8 hover:border-golden/50 transition-all duration-300 hover:transform hover:scale-105">
                <CheckCircle className="w-12 h-12 text-golden mb-4" />
                <p className="text-4xl font-bold text-white mb-2">95%</p>
                <p className="text-gray-300 text-sm">Tasa de Éxito</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
