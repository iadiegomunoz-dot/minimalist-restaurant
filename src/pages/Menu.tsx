import { useState } from 'react';
import { Link } from 'react-router-dom';
import { menuData } from '../data/menuData';
import { ShrimpSVG, ShellSVG } from '../components/Illustrations';

export default function Menu() {
  const categories = [
    { id: 'barra_fria', title: 'BARRA FRÍA' },
    { id: 'entradas', title: 'ENTRADAS' },
    { id: 'fondos', title: 'FONDOS' },
    { id: 'sanguches', title: 'VEG & SÁNDWICHES' },
    { id: 'postres', title: 'POSTRES' },
    { id: 'tragos', title: 'TRAGOS & BEBIDAS' }
  ];

  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const items = menuData.filter((item) => item.category === activeCategory);

  return (
    <div className="relative min-h-screen bg-sandi-cream py-16 overflow-hidden">
      
      {/* Decorative Illustrations */}
      <div className="absolute top-0 left-0 w-[400px] md:w-[600px] text-sandi-coral opacity-90 -translate-x-1/4 -translate-y-12 pointer-events-none z-0 rotate-[-15deg]">
        <ShrimpSVG />
      </div>
      
      <div className="absolute bottom-0 right-0 w-[400px] md:w-[500px] text-sandi-coral opacity-90 translate-x-1/4 translate-y-12 pointer-events-none z-0">
        <ShellSVG />
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Title area matching BRAND */}
        <div className="text-center mb-16 md:mb-24 mt-8 md:mt-0 flex flex-col items-center">
          <h1 className="font-brand text-4xl sm:text-5xl md:text-7xl lg:text-[90px] text-sandi-navy leading-none tracking-normal flex items-center justify-center gap-2 sm:gap-3 md:gap-6">
            <span className="text-2xl sm:text-3xl md:text-6xl text-sandi-coral mb-2 md:mb-4">*</span>
            MAR 
            <span className="text-2xl sm:text-3xl md:text-6xl text-sandi-coral mb-2 md:mb-4">*</span>
          </h1>
          <h2 className="font-brand text-5xl sm:text-6xl md:text-8xl lg:text-[110px] text-sandi-navy leading-none mt-2 md:mt-4">
            CALLAO
          </h2>
          <p className="font-sans font-bold tracking-[0.3em] text-sandi-coral uppercase mt-6 text-lg md:text-xl border-y-2 border-sandi-navy py-2 px-8">Restaurante</p>
        </div>

        {/* Menu Tabs */}
        <div className="flex overflow-x-auto justify-start md:justify-center gap-6 md:gap-12 border-b border-sandi-navy/20 mb-12 px-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`whitespace-nowrap pb-4 font-sans text-sm md:text-base font-bold uppercase tracking-[0.15em] transition-colors relative ${
                activeCategory === category.id 
                ? 'text-sandi-navy' 
                : 'text-sandi-navy/40 hover:text-sandi-navy/80'
              }`}
            >
              {category.title}
              {activeCategory === category.id && (
                <span className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-sandi-coral"></span>
              )}
            </button>
          ))}
        </div>

        {/* Active Category Content */}
        <div className="bg-white/80 backdrop-blur-md rounded-none p-6 md:p-12 shadow-none border-2 border-sandi-navy/10 min-h-[500px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {items.map((item) => (
              <Link 
                key={item.id} 
                to={`/menu/${item.id}`}
                className="group flex flex-col sm:flex-row items-center sm:items-start gap-6 hover:bg-white p-4 rounded-none transition-all duration-300 border-2 border-transparent hover:border-sandi-navy cursor-pointer"
              >
                {/* Thumbnail Mockup */}
                <div className="w-full sm:w-28 h-48 sm:h-28 shrink-0 rounded-none overflow-hidden border-2 border-sandi-navy/10 group-hover:border-sandi-coral transition-colors shadow-none mb-4 sm:mb-0">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 filter contrast-110"
                  />
                </div>
                
                {/* Content */}
                <div className="flex-1 flex flex-col justify-center w-full">
                  {/* Top Row: Name and Price */}
                  <div className="flex flex-col sm:flex-row justify-between items-baseline gap-2 mb-2 border-b border-sandi-navy/10 border-dashed pb-2">
                    <span className="font-serif text-2xl text-sandi-navy group-hover:text-sandi-coral transition-colors uppercase tracking-wide leading-tight">
                      {item.name}
                    </span>
                    <span className="font-sans font-bold text-lg text-sandi-navy whitespace-nowrap shrink-0 mt-1 sm:mt-0">
                      {item.weight && <span className="font-normal opacity-60 mr-2 text-sm">{item.weight} /</span>} 
                      {item.price}
                    </span>
                  </div>
                  
                  {/* Description */}
                  <p className="font-sans text-sandi-navy-light text-sm leading-relaxed font-medium opacity-90 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Ver plato link */}
                  <div className="mt-3 flex items-center gap-2 text-sandi-coral font-sans font-bold text-xs tracking-widest uppercase group-hover:gap-3 transition-all">
                    <span>Ver plato</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          {items.length === 0 && (
             <div className="flex items-center justify-center h-40 font-sans font-medium text-sandi-navy/50 text-xl">
                Próximamente disponible
             </div>
          )}
        </div>

      </div>
    </div>
  );
}
