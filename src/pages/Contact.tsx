import { ArrowUpRight, MapPin, Clock } from 'lucide-react';
import { ShellSVG } from '../components/Illustrations';

export default function Contact() {
  return (
    <div className="flex flex-col relative overflow-hidden bg-sandi-cream min-h-screen">
      
      {/* Decorative */}
      <div className="absolute bottom-0 right-0 w-[600px] text-sandi-coral opacity-[0.05] pointer-events-none z-0 translate-x-1/4 translate-y-1/4">
        <ShellSVG />
      </div>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
        
        {/* Info Column */}
        <div className="flex flex-col justify-center">
          <div className="mb-12">
             <h1 className="font-brand text-4xl sm:text-5xl md:text-7xl text-sandi-navy leading-none mb-2 tracking-normal flex items-center gap-3 md:gap-4">
                <span className="text-sandi-coral text-2xl sm:text-3xl md:text-5xl mb-2">*</span> MAR <span className="text-sandi-coral text-2xl sm:text-3xl md:text-5xl mb-2">*</span>
              </h1>
              <h2 className="font-brand text-5xl sm:text-6xl md:text-8xl text-sandi-navy leading-none mt-2">CALLAO</h2>
             <p className="font-sans font-bold tracking-[0.2em] text-sandi-coral uppercase mt-6 text-lg border-y-2 border-sandi-navy py-2 inline-block">Restaurante</p>
          </div>
          
          <div className="space-y-10">
            <div className="flex gap-4 items-start">
              <MapPin className="text-sandi-coral shrink-0 mt-1" size={28} />
              <div>
                <h3 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">Ubicación</h3>
                <a 
                  href="https://www.google.com/maps/place/Mar+Callao+Pichilemu/@-34.3869284,-72.0106272,17z/data=!3m1!4b1!4m6!3m5!1s0x966159c91c2c5667:0x5fb7e2e0e578bf0a!8m2!3d-34.3869284!4d-72.0080469" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block text-sandi-navy-light text-lg font-sans font-medium hover:text-sandi-coral transition-colors underline decoration-sandi-navy/20 underline-offset-4"
                >
                  Arturo Prat esquina J.J. Prieto,<br/>
                  Pichilemu.
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <Clock className="text-sandi-coral shrink-0 mt-1" size={28} />
              <div>
                <h3 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">Horarios</h3>
                <div className="text-sandi-navy-light text-lg font-sans font-medium">
                  <p className="text-sandi-navy font-bold mb-1">Lunes a Domingo</p>
                  <p>12:00 a 19:00 hrs</p>
                </div>
              </div>
            </div>
            
            <a href="https://wa.me/56975495257?text=Hola%2C%20quisiera%20hacer%20una%20reserva%20en%20Mar%20Callao." target="_blank" rel="noopener noreferrer" className="bg-sandi-navy text-white px-8 py-4 font-bold tracking-widest uppercase hover:bg-sandi-coral transition-colors flex items-center justify-center gap-2 max-w-sm mt-8 shadow-none rounded-none border-2 border-sandi-navy hover:border-sandi-coral w-inline-block">
                RESERVAR POR WHATSAPP
                <ArrowUpRight size={20} />
            </a>
          </div>
        </div>

        {/* Map Column */}
        <div className="bg-white p-2 shadow-none rounded-none border-4 border-sandi-navy h-[500px] lg:h-auto">
          <iframe 
            src="https://maps.google.com/maps?q=-34.3869284,-72.0080469&hl=es&z=16&output=embed"
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa de Ubicación Mar Callao"
            className="w-full h-full grayscale-[20%] contrast-125"
          ></iframe>
        </div>
      </section>

    </div>
  );
}
