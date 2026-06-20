import React from 'react';
import { Scale, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5491167291401', '_blank');
  };

  return (
    <footer className="bg-black border-t border-golden/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center mb-4">
              <img
                src="https://customer-assets.emergentagent.com/job_criminal-defense-law/artifacts/k44pylqo_Captura%20de%20pantalla%202026-06-19%20195216.png"
                alt="Alonso G. & Asociados"
                className="h-12 w-12 object-contain"
              />
              <span className="ml-3 text-lg font-semibold text-golden">Alonso G. & Asociados</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Estudio jurídico especializado en Derecho Penal, con más de 15 años
              de experiencia defendiendo los derechos de nuestros clientes.
            </p>
            <div className="flex items-center space-x-2 text-gray-300">
              <Scale className="w-5 h-5 text-golden" />
              <span className="text-sm">Matrícula profesional habilitada</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-golden transition-colors duration-300"
                >
                  Nuestros Servicios
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-golden transition-colors duration-300"
                >
                  Sobre Nosotros
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-golden transition-colors duration-300"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contacto</h3>
            <ul className="space-y-4">
              <li>
                <button
                  onClick={handleWhatsAppClick}
                  className="flex items-start text-gray-400 hover:text-golden transition-colors duration-300 group"
                >
                  <Phone className="w-5 h-5 text-golden mt-0.5 mr-3 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-sm text-gray-500">WhatsApp</p>
                    <p className="font-medium">+54 9 11 6729-1401</p>
                  </div>
                </button>
              </li>
              <li className="flex items-start text-gray-400">
                <MapPin className="w-5 h-5 text-golden mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500">Cobertura</p>
                  <p className="font-medium">Buenos Aires, Argentina</p>
                  <p className="text-sm">Nación y Provincia</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-golden/20 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>© {currentYear} Alonso G. & Asociados. Todos los derechos reservados.</p>
            <p className="mt-4 md:mt-0">
              Estudio Jurídico Especializado en Derecho Penal
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
