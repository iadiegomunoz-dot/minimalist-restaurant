import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { ShrimpSVG, ShellSVG } from '../components/Illustrations';
import { menuData } from '../data/menuData';

export default function Home() {
  // Select 3 featured dishes to showcase on the home page
  const featuredItems = menuData.filter(item => ['bf1', 'ent2', 'fon3'].includes(item.id));

  return (
    <div className="flex flex-col relative overflow-hidden">
      
      {/* Decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] text-sandi-coral opacity-[0.03] pointer-events-none z-0">
        <ShrimpSVG />
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-20 lg:pt-32 lg:pb-32 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center">
          
          <h1 className="font-brand text-5xl sm:text-6xl md:text-7xl lg:text-[90px] leading-none text-sandi-navy mb-4 tracking-normal flex items-center gap-3 sm:gap-4">
            <span className="text-sandi-coral text-3xl sm:text-4xl md:text-6xl mb-2">*</span>
            MAR
            <span className="text-sandi-coral text-3xl sm:text-4xl md:text-6xl mb-2">*</span>
          </h1>
          <h2 className="font-brand text-6xl sm:text-7xl md:text-8xl lg:text-[110px] text-sandi-navy mb-6 leading-none">
            CALLAO
          </h2>
          <p className="font-sans font-bold tracking-[0.3em] text-sandi-coral uppercase text-xl md:text-2xl mb-12 border-y-2 border-sandi-navy py-2 px-8">
            Restaurante
          </p>

          <p className="font-sans text-xl md:text-2xl font-medium leading-relaxed text-sandi-navy-light max-w-2xl mb-12">
            Disfruta de nuestros mariscos frescos, empanadas y ceviches con el toque clásico de nuestro menú.
          </p>
            
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link 
              to="/menu" 
              className="bg-sandi-navy text-white px-10 py-5 font-bold tracking-widest uppercase hover:bg-sandi-coral transition-colors text-center shadow-none rounded-none"
            >
              VER EL MENÚ
            </Link>
            <a href="https://wa.me/56975495257?text=Hola%2C%20quisiera%20hacer%20una%20reserva%20en%20Mar%20Callao." target="_blank" rel="noopener noreferrer" className="bg-sandi-cream text-sandi-navy px-10 py-5 font-bold tracking-widest uppercase hover:bg-sandi-navy hover:text-white transition-colors text-center border-2 border-sandi-navy flex items-center justify-center gap-2 rounded-none">
              RESERVAR MESA
              <ArrowUpRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* History Section (Landing Page Feel) */}
      <section className="py-24 bg-white relative z-10 border-y-2 border-sandi-navy/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden group border-4 border-sandi-navy">
            <img 
              src="/src/assets/images/paila_marina_1787257535425.jpg" 
              alt="Ambiente del restaurante" 
              className="w-full h-full object-cover filter contrast-110 saturate-100 group-hover:scale-105 transition-transform duration-700" 
            />
          </div>
          
          {/* Content */}
          <div className="flex flex-col items-start">
            <span className="font-sans font-bold uppercase tracking-widest text-sandi-coral text-sm mb-4 border-b-2 border-sandi-coral pb-1">
              NUESTRA HISTORIA
            </span>
            <h2 className="font-serif text-5xl md:text-6xl text-sandi-navy mb-8 tracking-wide leading-tight">
              TRADICIÓN CON <br/> SABOR A MAR
            </h2>
            <div className="space-y-6 font-sans text-lg text-sandi-navy-light leading-relaxed font-medium mb-10">
              <p>
                Nacimos del profundo amor por el océano y la rica tradición culinaria de nuestras costas. En <strong>Mar Callao</strong>, cada plato es un homenaje a los pescadores locales y a las recetas transmitidas de generación en generación.
              </p>
              <p>
                Nuestra misión es simple y honesta: traer a tu mesa la frescura absoluta del Pacífico, respetando los ciclos naturales y celebrando la riqueza de nuestra gastronomía en un ambiente elegante, pero con la calidez del hogar.
              </p>
            </div>
            <Link 
              to="/menu" 
              className="bg-transparent text-sandi-navy border-2 border-sandi-navy px-8 py-4 font-bold tracking-widest uppercase hover:bg-sandi-coral hover:text-white hover:border-sandi-coral transition-colors text-center rounded-none"
            >
              NUESTRA FILOSOFÍA
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-24 bg-sandi-cream relative z-10 overflow-hidden">
        {/* Background Decorative Shell */}
        <div className="absolute top-0 right-0 w-[500px] text-sandi-coral opacity-[0.04] pointer-events-none z-0 translate-x-1/3 -translate-y-1/4 rotate-12">
          <ShellSVG />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="font-serif text-5xl md:text-7xl text-sandi-navy tracking-wide uppercase">
              Los Favoritos
            </h2>
            <h3 className="font-display text-3xl md:text-5xl text-sandi-coral -mt-2">
              DE LA CASA
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map(item => (
              <Link to={`/menu/${item.id}`} key={item.id} className="group flex flex-col bg-white border-2 border-sandi-navy hover:border-sandi-coral transition-colors duration-300">
                <div className="aspect-[4/3] overflow-hidden border-b-2 border-sandi-navy group-hover:border-sandi-coral transition-colors">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                   <div className="flex justify-between items-start mb-4 gap-4 border-b-2 border-sandi-navy/10 pb-4 border-dashed">
                     <h4 className="font-serif text-2xl text-sandi-navy group-hover:text-sandi-coral transition-colors leading-tight uppercase">{item.name}</h4>
                     <span className="font-sans font-bold text-lg text-sandi-navy whitespace-nowrap">{item.price}</span>
                   </div>
                   <p className="font-sans text-sandi-navy-light text-sm font-medium mb-8 line-clamp-3 leading-relaxed">{item.description}</p>
                   
                   <div className="mt-auto inline-flex items-center text-sm font-bold tracking-widest uppercase text-sandi-navy group-hover:text-sandi-coral transition-colors">
                      VER DETALLE <ArrowUpRight size={18} className="ml-2" />
                   </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-16 text-center">
             <Link to="/menu" className="inline-block bg-sandi-navy text-white px-10 py-5 font-bold tracking-widest uppercase hover:bg-sandi-coral transition-colors text-center shadow-none rounded-none border-2 border-sandi-navy hover:border-sandi-coral">
                VER CARTA COMPLETA
             </Link>
          </div>
        </div>
      </section>

      {/* Bar / Experience Section */}
      <section className="py-24 bg-sandi-navy text-sandi-cream relative z-10 border-t-8 border-sandi-coral overflow-hidden">
        {/* Decorative Shrimp */}
        <div className="absolute bottom-0 left-0 w-[600px] text-sandi-coral opacity-[0.05] pointer-events-none z-0 -translate-x-1/4 translate-y-1/4 -rotate-12">
          <ShrimpSVG />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          
          <div className="flex flex-col items-start order-2 lg:order-1">
             <span className="font-sans font-bold uppercase tracking-widest text-sandi-coral text-sm mb-4 border-b-2 border-sandi-coral pb-1">
              BARRA Y COCTELERÍA
            </span>
            <h2 className="font-serif text-5xl md:text-6xl text-white mb-6 tracking-wide leading-tight uppercase">
              El Maridaje <br/> Perfecto
            </h2>
            <p className="font-sans text-lg text-sandi-cream/80 leading-relaxed font-medium mb-10 max-w-lg">
              No hay buen plato del mar sin una bebida que lo acompañe. Disfruta de nuestra selección de limonadas frescas, destilados y por supuesto, el clásico Pisco Sour preparado en su punto exacto.
            </p>
            <Link 
              to="/menu" 
              className="bg-sandi-coral text-white px-8 py-4 font-bold tracking-widest uppercase hover:bg-white hover:text-sandi-navy transition-colors text-center border-2 border-sandi-coral hover:border-white rounded-none"
            >
              DESCUBRE LAS BEBIDAS
            </Link>
          </div>

          <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square overflow-hidden border-4 border-sandi-coral order-1 lg:order-2">
            <img 
              src="/src/assets/images/pisco_sour_1787257603165.jpg" 
              alt="Coctelería" 
              className="w-full h-full object-cover filter contrast-125 saturate-110" 
            />
          </div>

        </div>
      </section>

      {/* Instagram / Social Section */}
      <section className="py-24 bg-sandi-cream relative z-10 border-t border-sandi-navy/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="font-sans font-bold uppercase tracking-[0.2em] text-sandi-coral text-sm mb-4 border-b-2 border-sandi-coral pb-1">
              LA EXPERIENCIA FRENTE AL MAR
            </span>
            <div className="w-full max-w-3xl mx-auto text-center mb-4">
              <h2 className="font-brand text-3xl sm:text-4xl md:text-6xl text-sandi-navy uppercase leading-tight break-all px-2">
                @marcallao_restaurante
              </h2>
              <div className="flex items-center justify-center gap-3 mt-3">
                <span className="text-sandi-coral text-2xl md:text-3xl">*</span>
                <span className="w-10 md:w-16 h-[2px] bg-sandi-coral"></span>
                <span className="text-sandi-coral text-2xl md:text-3xl">*</span>
              </div>
            </div>
            <p className="font-sans text-sandi-navy-light font-medium mt-6 max-w-lg">
              Síguenos en Instagram para ver el día a día en nuestro restaurante de playa en Pichilemu, eventos especiales y más.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <a href="https://www.instagram.com/marcallao_restaurante/" target="_blank" rel="noopener noreferrer" className="relative aspect-square overflow-hidden border-2 border-transparent hover:border-sandi-navy group transition-colors">
              <img src="/src/assets/images/ceviche_clasico_1787257563207.jpg" alt="Plato" className="w-full h-full object-cover filter contrast-110 group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-sandi-navy/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="text-white" size={40} />
              </div>
            </a>
            <a href="https://www.instagram.com/marcallao_restaurante/" target="_blank" rel="noopener noreferrer" className="relative aspect-square overflow-hidden border-2 border-transparent hover:border-sandi-navy group transition-colors">
              <img src="/src/assets/images/pastel_chocolate_1787257793529.jpg" alt="Ambiente" className="w-full h-full object-cover filter contrast-110 group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-sandi-navy/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="text-white" size={40} />
              </div>
            </a>
            <a href="https://www.instagram.com/marcallao_restaurante/" target="_blank" rel="noopener noreferrer" className="relative aspect-square overflow-hidden border-2 border-transparent hover:border-sandi-navy group transition-colors">
              <img src="/src/assets/images/machas_parmesana_1787257459489.jpg" alt="Mar" className="w-full h-full object-cover filter contrast-110 group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-sandi-navy/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="text-white" size={40} />
              </div>
            </a>
            <a href="https://www.instagram.com/marcallao_restaurante/" target="_blank" rel="noopener noreferrer" className="relative aspect-square overflow-hidden border-2 border-transparent hover:border-sandi-navy group transition-colors">
              <img src="/src/assets/images/ramazzotti_spritz_1787257807921.jpg" alt="Tragos" className="w-full h-full object-cover filter contrast-110 group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-sandi-navy/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="text-white" size={40} />
              </div>
            </a>
          </div>

          <div className="mt-12 text-center">
             <a href="https://www.instagram.com/marcallao_restaurante/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-sandi-coral text-white px-8 py-4 font-bold tracking-widest uppercase hover:bg-sandi-navy transition-colors shadow-none rounded-none border-2 border-sandi-coral hover:border-sandi-navy">
                <Instagram size={20} className="mr-3" />
                SÍGUENOS
             </a>
          </div>
        </div>
      </section>

      {/* Info Banner */}
      <section className="bg-sandi-coral text-white py-16 z-10 shadow-none border-t-8 border-sandi-navy">
         <div className="max-w-4xl mx-auto px-6 text-center">
            <h3 className="font-display text-3xl md:text-4xl text-sandi-navy mb-6">Nuevo Horario</h3>
            <p className="font-sans text-xl md:text-2xl font-bold uppercase tracking-wider mb-2">
              Lunes a domingo
            </p>
            <p className="font-sans text-xl opacity-90 font-medium">
              De 12:00 a 19:00 hrs
            </p>
         </div>
      </section>

    </div>
  );
}
