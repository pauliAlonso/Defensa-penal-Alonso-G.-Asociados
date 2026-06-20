import React from 'react';
import { Shield, Briefcase, Users, Package, Scale } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const services = [
  {
    icon: Shield,
    title: 'Defensa Penal General',
    description: 'Representación legal integral en todo tipo de procesos penales, desde la investigación hasta el juicio oral.',
    features: ['Delitos contra las personas', 'Delitos contra la propiedad', 'Defensa en todas las instancias']
  },
  {
    icon: Briefcase,
    title: 'Delitos Económicos',
    description: 'Especialización en casos complejos de delitos financieros, estafas, lavado de activos y fraudes empresariales.',
    features: ['Estafas y fraudes', 'Lavado de activos', 'Delitos tributarios']
  },
  {
    icon: Users,
    title: 'Violencia de Género',
    description: 'Asesoramiento y defensa especializada en casos de violencia doméstica y de género, con enfoque sensible.',
    features: ['Violencia doméstica', 'Medidas cautelares', 'Asesoramiento víctimas']
  },
  {
    icon: Package,
    title: 'Narcotráfico',
    description: 'Defensa estratégica en causas relacionadas con estupefacientes, con amplia experiencia en casos complejos.',
    features: ['Tráfico de estupefacientes', 'Tenencia para consumo', 'Casos federales']
  },
  {
    icon: Scale,
    title: 'Otras Especialidades',
    description: 'Asesoramiento integral en diversas áreas del derecho penal, adaptado a sus necesidades específicas.',
    features: ['Delitos informáticos', 'Recursos y apelaciones', 'Excarcelaciones']
  }
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-golden/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-golden/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nuestras <span className="text-golden">Especialidades</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ofrecemos defensa legal experta en todas las áreas del derecho penal,
            con un enfoque personalizado para cada caso.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="bg-black/40 backdrop-blur-sm border-golden/20 hover:border-golden/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-golden/10 group"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-golden/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-golden/20 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-golden" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-golden transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-gray-300">
                        <span className="inline-block w-1.5 h-1.5 bg-golden rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
