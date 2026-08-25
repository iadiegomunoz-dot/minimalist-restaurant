import { Link, Outlet, useLocation } from 'react-router-dom';
import { X, Instagram, Anchor, ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'INICIO', path: '/' },
    { name: 'CARTA', path: '/menu' },
    { name: 'CONTACTO', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-sandi-coral selection:text-white relative">
      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-sandi-cream shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex flex-col items-center justify-center group">
              <span className="font-brand text-lg sm:text-2xl md:text-3xl leading-none tracking-normal text-sandi-navy group-hover:text-sandi-coral transition-colors flex items-center gap-1 sm:gap-2">
                <span className="text-sandi-coral mt-0.5 sm:mt-1 text-sm sm:text-xl md:text-2xl">*</span> MAR <span className="text-sandi-coral mt-0.5 sm:mt-1 text-sm sm:text-xl md:text-2xl">*</span>
              </span>
              <span className="font-brand text-xl sm:text-3xl md:text-4xl leading-none text-sandi-navy mt-0.5 sm:mt-1 group-hover:text-sandi-coral transition-colors">
                CALLAO
              </span>
            </Link>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-12">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-lg font-bold tracking-wide uppercase transition-colors duration-300 hover:text-sandi-coral ${
                    location.pathname === link.path ? 'text-sandi-coral' : 'text-sandi-navy'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pl-8 border-l-2 border-sandi-navy-light/30 flex items-center gap-4">
                <a href="https://wa.me/56975495257?text=Hola%2C%20quisiera%20hacer%20una%20reserva%20en%20Mar%20Callao." target="_blank" rel="noopener noreferrer" className="bg-sandi-navy text-white px-6 py-2.5 text-sm font-bold tracking-wider uppercase hover:bg-sandi-coral transition-colors">
                  Reservar
                </a>
                <a href="https://mar-callao.getjusto.com/reservas/RCKuQhsgW6DRNJuR8?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAcGRvZgJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAafihgO24S8ddJOdGfZTcYXlR5ZGHOLgku8TgIR_ZR2yopdHIKNGZ29ikyHmNQ_aem_DUyIdJ4YLr5NoI1d1PhQtw" target="_blank" rel="noopener noreferrer" className="bg-sandi-coral text-white px-6 py-2.5 text-sm font-bold tracking-wider uppercase hover:bg-sandi-navy transition-colors">
                  Delivery
                </a>
              </div>
            </div>

            {/* Mobile Nav: Reservar + Hamburger */}
            <div className="flex md:hidden items-center gap-3">
              <a href="https://wa.me/56975495257?text=Hola%2C%20quisiera%20hacer%20una%20reserva%20en%20Mar%20Callao." target="_blank" rel="noopener noreferrer" className="bg-sandi-navy text-white px-4 py-2 text-xs font-bold tracking-widest uppercase">
                Reservar
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-sandi-navy hover:text-sandi-coral transition p-2"
              >
                {isMobileMenuOpen ? <X size={20} /> : <span className="flex flex-col gap-[4px]"><span className="block w-5 h-[2px] bg-sandi-navy"></span><span className="block w-5 h-[2px] bg-sandi-navy"></span><span className="block w-5 h-[2px] bg-sandi-navy"></span></span>}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-sandi-cream border-t border-sandi-navy/10 absolute w-full left-0 shadow-xl">
            <div className="px-4 pt-3 pb-5 flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-bold tracking-widest uppercase ${
                    location.pathname === link.path ? 'text-sandi-coral' : 'text-sandi-navy'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-sandi-navy/10 flex flex-col gap-2.5">
                <a href="https://wa.me/56975495257?text=Hola%2C%20quisiera%20hacer%20una%20reserva%20en%20Mar%20Callao." target="_blank" rel="noopener noreferrer" className="w-full bg-sandi-navy text-white px-4 py-2.5 text-xs font-bold tracking-widest uppercase text-center">
                  Reservas
                </a>
                <a href="https://mar-callao.getjusto.com/reservas/RCKuQhsgW6DRNJuR8?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAcGRvZgJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAafihgO24S8ddJOdGfZTcYXlR5ZGHOLgku8TgIR_ZR2yopdHIKNGZ29ikyHmNQ_aem_DUyIdJ4YLr5NoI1d1PhQtw" target="_blank" rel="noopener noreferrer" className="w-full bg-sandi-coral text-white px-4 py-2.5 text-xs font-bold tracking-widest uppercase text-center">
                  Pedir Delivery
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-sandi-navy text-sandi-cream py-20 border-t-8 border-sandi-coral">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
            
            {/* Column 1: Brand */}
            <div className="flex flex-col items-start space-y-6">
              <Link to="/" className="flex flex-col items-start group">
                <span className="font-brand text-4xl md:text-5xl leading-none tracking-normal text-white group-hover:text-sandi-coral transition-colors flex items-center gap-3">
                  <span className="text-sandi-coral mt-2 text-2xl md:text-3xl">*</span> MAR <span className="text-sandi-coral mt-2 text-2xl md:text-3xl">*</span>
                </span>
                <span className="font-brand text-5xl md:text-6xl leading-none text-white mt-2 group-hover:text-sandi-coral transition-colors">
                  CALLAO
                </span>
                <span className="font-sans font-bold tracking-[0.2em] text-sandi-coral uppercase mt-3 text-sm">Restaurante</span>
              </Link>
              <p className="font-sans text-sandi-cream/80 text-sm leading-relaxed max-w-xs font-medium">
                Restaurante de playa en Pichilemu.<br/>Una experiencia by <strong>@marcallao_restaurante</strong>
              </p>
              <div className="flex gap-4 pt-2">
                <a href="https://www.instagram.com/marcallao_restaurante/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-sandi-coral text-white rounded-none flex items-center justify-center hover:bg-white hover:text-sandi-coral transition-colors shadow-none border border-transparent hover:border-sandi-coral">
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            {/* Column 2: Navigation */}
            <div>
              <h4 className="font-serif text-2xl text-white mb-6 uppercase tracking-wide">Navegación</h4>
              <ul className="space-y-4 font-sans font-medium text-sandi-cream/80">
                <li><Link to="/" className="hover:text-sandi-coral transition-colors block">Inicio</Link></li>
                <li><Link to="/menu" className="hover:text-sandi-coral transition-colors block">Nuestra Carta</Link></li>
                <li><Link to="/contact" className="hover:text-sandi-coral transition-colors block">Contacto & Ubicación</Link></li>
                <li><a href="https://mar-callao.getjusto.com/reservas/RCKuQhsgW6DRNJuR8?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAcGRvZgJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAafihgO24S8ddJOdGfZTcYXlR5ZGHOLgku8TgIR_ZR2yopdHIKNGZ29ikyHmNQ_aem_DUyIdJ4YLr5NoI1d1PhQtw" target="_blank" rel="noopener noreferrer" className="hover:text-sandi-coral transition-colors block">Reservas Online</a></li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div>
              <h4 className="font-serif text-2xl text-white mb-6 uppercase tracking-wide">Contacto</h4>
              <ul className="space-y-4 font-sans font-medium text-sandi-cream/80">
                <li className="flex items-start gap-3">
                  <span className="text-sandi-coral font-bold mt-0.5">U:</span>
                  <a 
                    href="https://www.google.com/maps/place/Mar+Callao+Pichilemu/@-34.3869284,-72.0106272,17z/data=!3m1!4b1!4m6!3m5!1s0x966159c91c2c5667:0x5fb7e2e0e578bf0a!8m2!3d-34.3869284!4d-72.0080469" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-sandi-coral transition-colors underline decoration-white/20 underline-offset-4"
                  >
                    Arturo Prat esquina J.J. Prieto,<br/>Pichilemu.
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-sandi-coral font-bold">T:</span>
                  <a href="https://wa.me/56975495257?text=Hola%2C%20quisiera%20hacer%20una%20reserva%20en%20Mar%20Callao." target="_blank" rel="noopener noreferrer" className="hover:text-sandi-coral transition-colors">
                    +56 9 7549 5257
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Hours */}
            <div>
              <h4 className="font-serif text-2xl text-white mb-6 uppercase tracking-wide">Horarios</h4>
              <div className="bg-white/5 p-6 rounded-none border border-white/10 font-sans font-medium text-sandi-cream/90">
                <p className="font-bold text-sandi-coral mb-2">Lunes a Domingo</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between pt-1">
                    <span>Abierto de:</span>
                    <span>12:00 a 19:00 hrs</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-white/10 text-center font-sans font-bold tracking-widest text-sandi-cream/50 text-xs uppercase flex flex-col md:flex-row justify-between items-center gap-4">
            <span>© {new Date().getFullYear()} MAR CALLAO. TODOS LOS DERECHOS RESERVADOS.</span>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <Link to="/terms" className="hover:text-sandi-coral transition-colors">Términos y Condiciones</Link>
              <Link to="/privacy" className="hover:text-sandi-coral transition-colors">Política de Privacidad</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
