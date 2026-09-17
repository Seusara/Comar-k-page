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

  const accept = () => {
    localStorage.setItem('cookies_accepted', 'true');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('cookies_accepted', 'false');
    setVisible(false);
    // Disable GA if user declines
    window['ga-disable-G-XXXXXXXXXX'] = true;
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[9999] p-4"
        >
          <div className="max-w-[640px] mx-auto bg-[#111] border border-[#1F1F1F] rounded-2xl p-5 shadow-2xl shadow-black/60">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-white text-sm font-medium mb-1">Usamos cookies</p>
                <p className="text-[#666] text-xs leading-relaxed">
                  Este sitio usa cookies de análisis para mejorar tu experiencia.
                  Consulta nuestro{' '}
                  <button
                    onClick={() => document.getElementById('privacidad')?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-[#00D4FF] hover:underline"
                  >
                    aviso de privacidad
                  </button>.
                </p>
              </div>
              <button onClick={() => setVisible(false)} className="text-[#444] hover:text-white transition-colors p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={accept}
                className="flex-1 py-2 bg-[#00D4FF] rounded-lg text-[#0A0A0A] font-semibold text-xs hover:bg-[#00BFEF] transition-colors"
              >
                Aceptar
              </button>
              <button
                onClick={decline}
                className="flex-1 py-2 bg-[#1A1A1A] border border-[#252525] rounded-lg text-[#888] text-xs hover:text-white hover:border-[#333] transition-all"
              >
                Rechazar
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
