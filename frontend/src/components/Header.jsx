import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './ui/button';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5491167291401', '_blank');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('hero')}>
            <img
              src="https://customer-assets.emergentagent.com/job_criminal-defense-law/artifacts/k44pylqo_Captura%20de%20pantalla%202026-06-19%20195216.png"
              alt="Alonso G. & Asociados"
              className="h-12 w-12 md:h-14 md:w-14 object-contain"
            />
            <span className="ml-3 text-lg md:text-xl font-semibold text-golden">Alonso G. & Asociados</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('servicios')}
              className="text-gray-300 hover:text-golden transition-colors duration-300 font-medium"
            >
              Servicios
            </button>
            <button
              onClick={() => scrollToSection('nosotros')}
              className="text-gray-300 hover:text-golden transition-colors duration-300 font-medium"
            >
              Nosotros
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="text-gray-300 hover:text-golden transition-colors duration-300 font-medium"
            >
              Contacto
            </button>
            <Button
              onClick={handleWhatsAppClick}
              className="bg-golden hover:bg-golden-dark text-black font-semibold px-6 py-2 transition-all duration-300 hover:scale-105"
            >
              <Phone className="w-4 h-4 mr-2" />
              Consulta Inmediata
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-golden hover:text-golden-light transition-colors"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 space-y-4 animate-fade-in">
            <button
              onClick={() => scrollToSection('servicios')}
              className="block w-full text-left text-gray-300 hover:text-golden transition-colors duration-300 font-medium py-2"
            >
              Servicios
            </button>
            <button
              onClick={() => scrollToSection('nosotros')}
              className="block w-full text-left text-gray-300 hover:text-golden transition-colors duration-300 font-medium py-2"
            >
              Nosotros
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="block w-full text-left text-gray-300 hover:text-golden transition-colors duration-300 font-medium py-2"
            >
              Contacto
            </button>
            <Button
              onClick={handleWhatsAppClick}
              className="w-full bg-golden hover:bg-golden-dark text-black font-semibold transition-all duration-300"
            >
              <Phone className="w-4 h-4 mr-2" />
              Consulta Inmediata
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
