import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="min-h-screen py-12 lg:py-20 bg-sandi-cream">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center text-sm font-bold tracking-widest uppercase text-sandi-navy hover:text-white hover:bg-sandi-coral transition-colors mb-10 bg-white px-6 py-3 rounded-none shadow-none border-2 border-sandi-navy"
        >
          <ArrowLeft size={18} className="mr-2" />
          VOLVER AL INICIO
        </Link>

        <div className="bg-white border-4 border-sandi-navy p-8 lg:p-12">
          <h1 className="font-serif text-4xl md:text-5xl text-sandi-navy mb-8 uppercase tracking-wide">
            Política de Privacidad
          </h1>

          <div className="space-y-8 text-sandi-navy-light leading-relaxed text-base md:text-lg font-medium font-sans">
            <section>
              <h2 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">1. Datos que recopilamos</h2>
              <p>
                Este sitio web no requiere registro y no recopila datos personales de forma directa. Los datos que compartas voluntariamente a través de WhatsApp o de la plataforma de reservas (como nombre, teléfono o correo) se utilizan exclusivamente para gestionar tu reserva o pedido.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">2. Uso de la información</h2>
              <p>
                La información proporcionada se utiliza únicamente para confirmar reservas, procesar pedidos y responder consultas. No vendemos, cedemos ni compartimos tus datos con terceros para fines publicitarios.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">3. Plataformas externas</h2>
              <p>
                Los pedidos de delivery se gestionan a través de la plataforma Justo y las comunicaciones de reserva a través de WhatsApp. Al usar estos servicios se aplican sus propias políticas de privacidad y tratamiento de datos.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">4. Cookies</h2>
              <p>
                Este sitio puede utilizar cookies técnicas necesarias para su correcto funcionamiento. No utilizamos cookies de seguimiento con fines publicitarios.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">5. Contacto</h2>
              <p>
                Para consultas sobre el tratamiento de tus datos personales, contáctanos por WhatsApp al +56 9 7549 5257.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}