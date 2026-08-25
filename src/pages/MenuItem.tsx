import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { menuData } from '../data/menuData';

const DELIVERY_URL = "https://mar-callao.getjusto.com/reservas/RCKuQhsgW6DRNJuR8?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAcGRvZgJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAafihgO24S8ddJOdGfZTcYXlR5ZGHOLgku8TgIR_ZR2yopdHIKNGZ29ikyHmNQ_aem_DUyIdJ4YLr5NoI1d1PhQtw";

export default function MenuItem() {
  const { id } = useParams<{ id: string }>();
  const item = menuData.find((m) => m.id === id);

  if (!item) {
    return <Navigate to="/menu" replace />;
  }

  const categoryName = 
    item.category === 'barra_fria' ? 'BARRA FRÍA' :
    item.category === 'entradas' ? 'ENTRADAS CALIENTES' : 
    item.category === 'fondos' ? 'PLATOS DE FONDO' : 
    'POSTRES';

  return (
    <div className="min-h-screen py-4 sm:py-12 lg:py-20 bg-sandi-cream">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        <Link 
          to="/menu" 
          className="inline-flex items-center text-[10px] sm:text-xs font-bold tracking-widest uppercase text-sandi-navy hover:text-white hover:bg-sandi-coral transition-colors mb-3 sm:mb-12 bg-white px-3 py-1.5 sm:px-6 sm:py-3 rounded-none shadow-none border border-sandi-navy sm:border-2"
        >
          <ArrowLeft size={14} className="mr-1.5 sm:mr-2" />
          VOLVER AL MENÚ
        </Link>

        <div className="bg-white rounded-none shadow-none overflow-hidden border border-sandi-navy sm:border-2 md:border-4">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Image Side - Mockup Style */}
            <div className="relative h-[180px] sm:h-[350px] lg:h-auto bg-sandi-cream p-2 sm:p-6 lg:p-12 flex items-center justify-center border-b border-sandi-navy sm:border-b-2 md:border-b-4 lg:border-b-0 lg:border-r-4 border-sandi-navy">
              {/* Decorative elements behind image */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sandi-navy to-transparent"></div>
              
              <div className="relative w-full h-full max-h-[150px] sm:max-h-[320px] lg:max-h-[500px] rounded-none overflow-hidden shadow-none border-2 sm:border-4 border-white transform hover:scale-[1.02] transition-transform duration-500">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                />
                
                {/* Weight badge overlaid on image */}
                {item.weight && (
                  <div className="absolute bottom-1.5 right-1.5 sm:bottom-4 sm:right-4 bg-sandi-navy text-white px-1.5 py-0.5 sm:px-3 sm:py-1.5 rounded-none border border-white/20">
                     <span className="font-sans font-bold text-[10px] sm:text-sm">{item.weight}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Content Side */}
            <div className="p-3 sm:p-8 lg:p-16 flex flex-col justify-center">
              
              <div className="mb-1.5 sm:mb-3">
                 <span className="font-sans font-bold uppercase tracking-widest text-white text-[9px] sm:text-xs bg-sandi-coral px-1.5 py-0.5 sm:px-3 sm:py-1.5 rounded-none">
                    {categoryName}
                 </span>
              </div>

              <div className="mb-3 sm:mb-6 mt-1.5 sm:mt-3 border-b border-sandi-navy/10 pb-3 sm:pb-6">
                <h1 className="font-serif text-xl sm:text-4xl md:text-5xl lg:text-6xl text-sandi-navy mb-1.5 sm:mb-3 leading-[1.1] uppercase tracking-wide">
                  {item.name}
                </h1>
                <p className="text-lg sm:text-3xl lg:text-4xl text-sandi-navy font-bold font-sans">
                  {item.price}
                </p>
              </div>

              <div className="space-y-2 sm:space-y-4 text-sandi-navy-light leading-relaxed text-xs sm:text-lg lg:text-xl mb-4 sm:mb-8 font-medium font-sans">
                <p>{item.longDescription || item.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="mt-auto flex flex-col sm:flex-row gap-1.5 sm:gap-3">
                <a href={DELIVERY_URL} target="_blank" rel="noopener noreferrer" className="bg-sandi-coral text-white px-4 py-2.5 sm:px-8 sm:py-5 font-bold tracking-widest uppercase hover:bg-sandi-navy transition-colors flex items-center justify-center gap-1.5 sm:gap-3 w-full sm:w-auto rounded-none shadow-none border border-sandi-coral sm:border-2 hover:border-sandi-navy text-[10px] sm:text-base">
                  PEDIR PARA DELIVERY
                  <ArrowUpRight size={14} className="sm:w-5 sm:h-5" />
                </a>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
