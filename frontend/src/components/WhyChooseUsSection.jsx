import React from 'react';
import { Shield, Zap, MessageCircle, FileCheck } from 'lucide-react';

const reasons = [
  {
    icon: Shield,
    title: 'Protección Total de sus Derechos',
    description: 'Defendemos sus derechos constitucionales con rigor y dedicación absoluta en cada etapa del proceso penal.'
  },
  {
    icon: Zap,
    title: 'Respuesta Inmediata',
    description: 'Entendemos la urgencia de los casos penales. Brindamos atención rápida y efectiva cuando más lo necesita.'
  },
  {
    icon: MessageCircle,
    title: 'Comunicación Transparente',
    description: 'Mantenemos a nuestros clientes informados en todo momento con explicaciones claras y accesibles.'
  },
  {
    icon: FileCheck,
    title: 'Estrategias Personalizadas',
    description: 'Cada caso es único. Desarrollamos estrategias legales adaptadas a sus necesidades específicas.'
  }
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-golden/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ¿Por Qué <span className="text-golden">Elegirnos?</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Nos distinguimos por nuestro compromiso inquebrantable con la justicia
              y la defensa de nuestros clientes.
            </p>
          </div>

          {/* Reasons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <div
                  key={index}
                  className="group bg-black/40 backdrop-blur-sm border border-golden/20 rounded-xl p-8 hover:border-golden/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-golden/10"
                >
                  <div className="flex items-start">
                    <div className="w-14 h-14 bg-golden/10 rounded-lg flex items-center justify-center mr-6 flex-shrink-0 group-hover:bg-golden/20 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-golden" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-golden transition-colors duration-300">
                        {reason.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
