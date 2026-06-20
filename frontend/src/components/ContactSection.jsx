import React, { useState } from 'react';
import { Phone, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission - will be replaced with actual backend integration
    setTimeout(() => {
      toast({
        title: '¡Consulta Enviada!',
        description: 'Nos pondremos en contacto con usted a la brevedad.',
      });
      setFormData({ nombre: '', telefono: '', mensaje: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Hola, me gustaría solicitar una consulta sobre un caso penal. Mi nombre es ${formData.nombre || '[Nombre]'}.`
    );
    window.open(`https://wa.me/5491167291401?text=${message}`, '_blank');
  };

  return (
    <section id="contacto" className="py-24 bg-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-golden/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-golden/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Solicite su <span className="text-golden">Consulta</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Está a un paso de obtener la defensa legal que necesita.
              Contáctenos ahora y reciba asesoramiento profesional inmediato.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm border border-golden/20 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Formulario de Contacto</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nombre" className="block text-gray-300 mb-2 font-medium">
                    Nombre Completo *
                  </label>
                  <Input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    value={formData.nombre}
                    onChange={handleChange}
                    className="bg-black/50 border-golden/30 text-white focus:border-golden transition-colors"
                    placeholder="Juan Pérez"
                  />
                </div>
                <div>
                  <label htmlFor="telefono" className="block text-gray-300 mb-2 font-medium">
                    Teléfono / WhatsApp *
                  </label>
                  <Input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    required
                    value={formData.telefono}
                    onChange={handleChange}
                    className="bg-black/50 border-golden/30 text-white focus:border-golden transition-colors"
                    placeholder="+54 9 11 1234-5678"
                  />
                </div>
                <div>
                  <label htmlFor="mensaje" className="block text-gray-300 mb-2 font-medium">
                    Mensaje / Consulta *
                  </label>
                  <Textarea
                    id="mensaje"
                    name="mensaje"
                    required
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows={5}
                    className="bg-black/50 border-golden/30 text-white focus:border-golden transition-colors resize-none"
                    placeholder="Describa brevemente su situación legal..."
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-golden hover:bg-golden-dark text-black font-bold py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-golden/50"
                >
                  <Send className="w-5 h-5 mr-2" />
                  {isSubmitting ? 'Enviando...' : 'Enviar Consulta'}
                </Button>
              </form>
            </div>

            {/* WhatsApp Direct Contact */}
            <div className="flex flex-col justify-center">
              <div className="bg-gradient-to-br from-golden/10 to-golden/5 backdrop-blur-sm border border-golden/30 rounded-xl p-8 mb-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-20 h-20 bg-golden/20 rounded-full flex items-center justify-center">
                    <Phone className="w-10 h-10 text-golden" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white text-center mb-4">
                  Atención Inmediata por WhatsApp
                </h3>
                <p className="text-gray-300 text-center mb-6 leading-relaxed">
                  ¿Necesita asesoramiento urgente? Comuníquese directamente con nosotros
                  a través de WhatsApp y reciba atención inmediata.
                </p>
                <Button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-golden hover:bg-golden-dark text-black font-bold py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-golden/50"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Chatear por WhatsApp
                </Button>
              </div>

              {/* Contact Info */}
              <div className="bg-black/40 backdrop-blur-sm border border-golden/20 rounded-xl p-8">
                <h4 className="text-xl font-bold text-white mb-4">Horario de Atención</h4>
                <div className="space-y-3 text-gray-300">
                  <p className="flex items-center">
                    <span className="w-2 h-2 bg-golden rounded-full mr-3"></span>
                    Lunes a Viernes: 9:00 - 20:00 hs
                  </p>
                  <p className="flex items-center">
                    <span className="w-2 h-2 bg-golden rounded-full mr-3"></span>
                    Sábados: 10:00 - 14:00 hs
                  </p>
                  <p className="flex items-center">
                    <span className="w-2 h-2 bg-golden rounded-full mr-3"></span>
                    Urgencias 24/7 por WhatsApp
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
