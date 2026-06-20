import React from 'react';
import { Phone, Shield, Scale, Clock } from 'lucide-react';
import { Button } from './ui/button';

export default function HeroSection() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5491167291401', '_blank');
  };

  const scrollToContact = () => {
    const element = document.getElementById('contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-gray-900"></div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-golden/10 border border-golden/30 rounded-full px-6 py-2 mb-8 animate-fade-in">
            <Shield className="w-4 h-4 text-golden" />
            <span className="text-golden text-sm font-medium">Especialistas en Derecho Penal</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 animate-slide-up">
            <span className="text-white">Defensa Legal </span>
            <span className="text-golden">Experta</span>
            <br />
            <span className="text-white">en Derecho Penal</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-delay">
            Más de 15 años protegiendo sus derechos en Nación y Provincia de Buenos Aires.
            Asesoramiento profesional inmediato para casos penales complejos.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-delay-2">
            <Button
              onClick={handleWhatsAppClick}
              size="lg"
              className="bg-golden hover:bg-golden-dark text-black font-bold px-8 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-golden/50 w-full sm:w-auto"
            >
              <Phone className="w-5 h-5 mr-2" />
              Consulta por WhatsApp
            </Button>
            <Button
              onClick={scrollToContact}
              size="lg"
              variant="outline"
              className="border-2 border-golden text-golden hover:bg-golden hover:text-black font-bold px-8 py-6 text-lg transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            >
              Solicitar Consulta
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-3xl mx-auto animate-fade-in-delay-3">
            <div className="flex flex-col items-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-golden/20 hover:border-golden/50 transition-all duration-300 hover:transform hover:scale-105">
              <Scale className="w-8 h-8 text-golden mb-3" />
              <p className="text-2xl font-bold text-white mb-1">+500</p>
              <p className="text-gray-400 text-sm">Casos Exitosos</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-golden/20 hover:border-golden/50 transition-all duration-300 hover:transform hover:scale-105">
              <Clock className="w-8 h-8 text-golden mb-3" />
              <p className="text-2xl font-bold text-white mb-1">24/7</p>
              <p className="text-gray-400 text-sm">Disponibilidad</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-golden/20 hover:border-golden/50 transition-all duration-300 hover:transform hover:scale-105">
              <Shield className="w-8 h-8 text-golden mb-3" />
              <p className="text-2xl font-bold text-white mb-1">15+</p>
              <p className="text-gray-400 text-sm">Años de Experiencia</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 to-transparent"></div>
    </section>
  );
}
