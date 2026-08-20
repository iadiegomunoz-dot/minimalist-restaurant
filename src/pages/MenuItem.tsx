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
    <div className="min-h-screen py-12 lg:py-20 bg-sandi-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <Link 
          to="/menu" 
          className="inline-flex items-center text-sm font-bold tracking-widest uppercase text-sandi-navy hover:text-white hover:bg-sandi-coral transition-colors mb-12 bg-white px-6 py-3 rounded-none shadow-none border-2 border-sandi-navy"
        >
          <ArrowLeft size={18} className="mr-2" />
          VOLVER AL MENÚ
        </Link>

        <div className="bg-white rounded-none shadow-none overflow-hidden border-4 border-sandi-navy">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Image Side - Mockup Style */}
            <div className="relative aspect-square lg:aspect-auto bg-sandi-cream p-8 lg:p-12 flex items-center justify-center border-b-4 lg:border-b-0 lg:border-r-4 border-sandi-navy">
              {/* Decorative elements behind image */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sandi-navy to-transparent"></div>
              
              <div className="relative w-full h-full max-h-[500px] rounded-none overflow-hidden shadow-none border-4 border-white transform hover:scale-[1.02] transition-transform duration-500">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                />
                
                {/* Weight badge overlaid on image */}
                {item.weight && (
                  <div className="absolute bottom-4 right-4 bg-sandi-navy text-white px-4 py-2 rounded-none border border-white/20">
                     <span className="font-sans font-bold">{item.weight}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Content Side */}
            <div className="p-10 lg:p-16 flex flex-col justify-center">
              
              <div className="mb-4">
                 <span className="font-sans font-bold uppercase tracking-widest text-white text-sm bg-sandi-coral px-4 py-2 rounded-none">
                    {categoryName}
                 </span>
              </div>

              <div className="mb-8 mt-4 border-b border-sandi-navy/10 pb-8">
                <h1 className="font-serif text-5xl md:text-6xl text-sandi-navy mb-4 leading-[1.1] uppercase tracking-wide">
                  {item.name}
                </h1>
                <p className="text-4xl text-sandi-navy font-bold font-sans">
                  {item.price}
                </p>
              </div>

              <div className="space-y-6 text-sandi-navy-light leading-relaxed text-xl mb-12 font-medium font-sans">
                <p>{item.longDescription || item.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="mt-auto flex flex-col sm:flex-row gap-4">
                <a href={DELIVERY_URL} target="_blank" rel="noopener noreferrer" className="bg-sandi-coral text-white px-8 py-5 font-bold tracking-widest uppercase hover:bg-sandi-navy transition-colors flex items-center justify-center gap-3 w-full sm:w-auto rounded-none shadow-none border-2 border-sandi-coral hover:border-sandi-navy">
                  PEDIR PARA DELIVERY
                  <ArrowUpRight size={20} />
                </a>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
