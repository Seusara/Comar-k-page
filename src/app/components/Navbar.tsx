import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WHATSAPP_URL } from '../lib/contact';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-[#060608]/90 backdrop-blur-xl border-b border-frost'
        : 'bg-transparent'
    }`}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          <img src="/logos/comark.webp" className="h-16 w-auto max-h-full" style={{ filter: 'brightness(0) invert(1)' }} alt="Comar-K" />

          <div className="hidden lg:flex items-center gap-8">
            {['servicios', 'clientes', 'planes', 'contacto'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-[#6B7280] hover:text-white transition-colors duration-200 text-sm capitalize"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press px-5 py-2 bg-[#00D4FF] rounded-full text-[#060608] font-semibold text-sm hover:shadow-[0_0_20px_rgba(0,212,255,0.25)] transition-all duration-200"
            >
              Solicita tu cotización
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-[#9CA3AF] hover:text-white p-2 transition-colors"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="lg:hidden bg-[#060608]/95 backdrop-blur-xl border-t border-frost"
          >
            <div className="px-6 py-6 space-y-1">
              {['servicios', 'clientes', 'planes', 'contacto'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left text-[#9CA3AF] hover:text-white py-3 text-sm capitalize transition-colors border-b border-frost last:border-0"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="btn-press block w-full mt-4 px-6 py-3 bg-[#00D4FF] rounded-full text-[#060608] font-semibold text-sm text-center"
              >
                Solicita tu cotización
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
