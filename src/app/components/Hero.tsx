import { motion } from 'motion/react';
import { ArrowRight, Clock, CheckCircle2 } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0A] pt-20">

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#00D4FF]/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#181818_1px,transparent_1px),linear-gradient(to_bottom,#181818_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Left Column — cada elemento entra escalonado */}
          <div className="text-center lg:text-left">

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#00D4FF]/10 border border-[#00D4FF]/20 rounded-full mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                <span className="text-[#00D4FF] text-xs font-medium tracking-wide">Comarca Lagunera</span>
              </div>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-[4.25rem] font-bold text-white leading-[1.08] tracking-tight mb-6">
              {['Tu', 'negocio', 'merece'].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.6, delay: 0.08 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block mr-[0.3em]"
                >
                  {word}
                </motion.span>
              ))}
              <br />
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00A8CC] bg-clip-text text-transparent">
                {['estar', 'en', 'línea.'].map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6, delay: 0.38 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block mr-[0.25em] last:mr-0"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg text-[#666] mb-3 leading-relaxed max-w-md mx-auto lg:mx-0"
            >
              Hacemos tu página web sin costo. Tú decides si quieres soporte después.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="text-sm text-[#444] mb-10"
            >
              Sin anticipos · Sin contratos forzosos
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-3 mb-10 justify-center lg:justify-start"
            >
              <button
                onClick={() => scrollToSection('contacto')}
                className="group px-7 py-3.5 bg-gradient-to-r from-[#00D4FF] to-[#00A8CC] rounded-full text-[#0A0A0A] font-semibold text-sm hover:shadow-xl hover:shadow-[#00D4FF]/25 transition-all duration-200 hover:scale-[1.03] flex items-center justify-center gap-2"
              >
                Quiero mi página gratis
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => scrollToSection('clientes')}
                className="px-7 py-3.5 border border-[#252525] rounded-full text-[#888] text-sm font-medium hover:border-[#333] hover:text-white transition-all duration-200"
              >
                Ver trabajos
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.48 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#111] border border-[#1A1A1A] rounded-full">
                <Clock className="w-3.5 h-3.5 text-[#555]" />
                <span className="text-xs text-[#555]">Entrega en 7–15 días</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#111] border border-[#1A1A1A] rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#555]" />
                <span className="text-xs text-[#555]">Soporte opcional</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column — mock flotante */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-4 bg-[#00D4FF]/8 rounded-3xl blur-3xl" />

            {/* Browser card flotando */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="bg-[#0F0F0F] rounded-2xl border border-[#1E1E1E] overflow-hidden shadow-2xl">

                {/* Barra del browser */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#141414] border-b border-[#1E1E1E]">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]" />
                  </div>
                  <div className="flex-1 mx-3 h-6 bg-[#1A1A1A] rounded-md flex items-center px-3">
                    <span className="text-[#333] text-xs">ferreteriasolap.mx</span>
                  </div>
                </div>

                {/* Sitio simulado — Ferretería Solap */}
                <div className="bg-[#0C0C0C]">

                  <div className="flex items-center justify-between px-6 py-3 border-b border-[#181818]">
                    <div className="flex items-center gap-2">
                      <img src="/src/assets/logos/solap.png" className="h-5 w-20 object-contain filter brightness-0 invert opacity-80" alt="Ferretería Solap" />
                      <span className="text-white text-xs font-medium">Ferretería Solap</span>
                    </div>
                    <div className="flex gap-4">
                      {['Productos', 'Servicios', 'Contacto'].map((item) => (
                        <span key={item} className="text-[#444] text-[10px]">{item}</span>
                      ))}
                    </div>
                  </div>

                  <div className="px-6 pt-8 pb-6">
                    <div className="h-2 w-24 bg-[#E8A020]/30 rounded-full mb-3" />
                    <div className="h-6 w-48 bg-[#252525] rounded-md mb-2" />
                    <div className="h-4 w-36 bg-[#1E1E1E] rounded mb-5" />
                    <div className="flex gap-2 mb-8">
                      <div className="h-8 w-28 bg-[#E8A020] rounded-full" />
                      <div className="h-8 w-28 bg-[#1A1A1A] border border-[#252525] rounded-full" />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { color: '#E8A020', label: 'Herramientas' },
                        { color: '#00D4FF', label: 'Materiales' },
                        { color: '#888',    label: 'Entrega' },
                      ].map(({ color, label }) => (
                        <div key={label} className="bg-[#141414] border border-[#1E1E1E] rounded-xl p-3">
                          <div className="w-6 h-6 rounded-lg mb-2" style={{ background: `${color}20` }}>
                            <div className="w-3 h-3 m-1.5 rounded" style={{ background: color }} />
                          </div>
                          <div className="h-2 w-14 bg-[#222] rounded-full mb-1" />
                          <div className="h-1.5 w-10 bg-[#1A1A1A] rounded-full" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative px-6 pb-5">
                    <div className="flex items-center gap-2 w-fit ml-auto bg-[#128C7E] rounded-full px-4 py-2">
                      <div className="w-3.5 h-3.5 rounded-full bg-white/20" />
                      <span className="text-white text-[10px] font-medium">WhatsApp</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Badge flotante independiente */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 bg-[#111] border border-[#1E1E1E] rounded-xl px-4 py-2.5 flex items-center gap-2.5"
            >
              <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
              <span className="text-xs text-[#888]">En producción · <span className="text-white">ferreteriasolap.mx</span></span>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
