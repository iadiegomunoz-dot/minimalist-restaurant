import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Terms() {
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
            Términos y Condiciones
          </h1>

          <div className="space-y-8 text-sandi-navy-light leading-relaxed text-base md:text-lg font-medium font-sans">
            <section>
              <h2 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">1. Información general</h2>
              <p>
                El sitio web de Mar Callao tiene fines informativos y de promoción del restaurante ubicado en Arturo Prat esquina J.J. Prieto, Pichilemu, Chile. El uso de este sitio implica la aceptación de los presentes términos.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">2. Reservas</h2>
              <p>
                Las reservas se gestionan a través de los canales oficiales: WhatsApp al +56 9 7549 5257 o la plataforma de reservas indicada en el sitio. La confirmación de una reserva está sujeta a disponibilidad de mesas y a la política de horarios del restaurante.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">3. Pedidos a domicilio</h2>
              <p>
                Los pedidos de delivery se realizan mediante la plataforma externa de Justo, cuyos precios, tiempos de entrega y disponibilidad dependen del servicio de delivery y pueden variar sin previo aviso. Mar Callao no se responsabiliza por demoras o errores del servicio externo.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">4. Alergias e intolerancias</h2>
              <p>
                Informa al personal del restaurante sobre cualquier alergia o intolerancia alimentaria antes de realizar tu pedido. Si bien tomamos precauciones, la manipulación de productos del mar en un ambiente compartido puede generar trazas de alérgenos.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">5. Propiedad intelectual</h2>
              <p>
                Los contenidos de este sitio, incluyendo textos, imágenes, logotipos y marcas, son propiedad de Mar Callao y no pueden ser reproducidos, distribuidos ni utilizados sin autorización previa por escrito.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-sandi-navy mb-2 uppercase tracking-wide">6. Limitación de responsabilidad</h2>
              <p>
                La información publicada en este sitio se entrega de buena fe y puede estar sujeta a cambios sin previo aviso. Mar Callao no se hace responsable por el uso indebido de la información contenida en el sitio.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}