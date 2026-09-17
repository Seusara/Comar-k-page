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
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'backdrop-blur-xl'
        : 'bg-transparent'
    }`}
      style={scrolled ? {
        background: 'rgba(5, 6, 15, 0.92)',
        borderBottom: '1px solid rgba(186, 215, 247, 0.06)',
      } : undefined}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <img src="/logos/comark.webp" className="h-14 w-auto" style={{ filter: 'brightness(0) invert(1)' }} alt="Comar-K" />

          <div className="hidden lg:flex items-center gap-8">
            {['servicios', 'clientes', 'planes', 'contacto'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-[var(--color-fog-veil)] hover:text-[var(--color-frost-glow)] transition-colors duration-200 text-sm capitalize"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {item}
              </button>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press glow-cyan glass-pill px-5 py-2 rounded-full text-white font-medium text-sm"
            >
              Solicita tu cotización
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-[var(--color-fog-veil)] hover:text-white p-2 transition-colors"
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
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="lg:hidden backdrop-blur-xl"
            style={{
              background: 'rgba(5, 6, 15, 0.95)',
              borderTop: '1px solid rgba(186, 215, 247, 0.06)',
            }}
          >
            <div className="px-6 py-6 space-y-1">
              {['servicios', 'clientes', 'planes', 'contacto'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left text-[var(--color-fog-veil)] hover:text-white py-3 text-sm capitalize transition-colors"
                  style={{ borderBottom: '1px solid rgba(186, 215, 247, 0.04)' }}
                >
                  {item}
                </button>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="btn-press block w-full mt-4 px-6 py-3 bg-[var(--color-brand)] rounded-full text-[var(--color-midnight-canvas)] font-semibold text-sm text-center"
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
