import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('cookies_accepted');
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => { localStorage.setItem('cookies_accepted', 'true'); setVisible(false); };
  const decline = () => { localStorage.setItem('cookies_accepted', 'false'); setVisible(false); window['ga-disable-G-XXXXXXXXXX'] = true; };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[9999] p-4"
        >
          <div className="max-w-[640px] mx-auto glass-card-highlight rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-sm font-medium mb-1" style={{ color: 'var(--color-frost-glow)' }}>Usamos cookies</p>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--color-moon-mist)' }}>
                  Este sitio usa cookies de análisis para mejorar tu experiencia. Consulta nuestro{' '}
                  <button onClick={() => document.getElementById('privacidad')?.scrollIntoView({ behavior: 'smooth' })} style={{ color: 'var(--color-brand)' }} className="hover:underline">aviso de privacidad</button>.
                </p>
              </div>
              <button onClick={() => setVisible(false)} className="p-1 transition-colors" style={{ color: 'var(--color-fog-veil)' }}><X className="w-4 h-4" /></button>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={accept} className="btn-press glow-cyan flex-1 py-2 rounded-full font-semibold text-xs transition-all" style={{ background: 'var(--color-brand)', color: 'var(--color-midnight-canvas)' }}>Aceptar</button>
              <button onClick={decline} className="btn-press glass-pill flex-1 py-2 rounded-full text-xs font-medium" style={{ color: 'var(--color-frost-glow)' }}>Rechazar</button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
