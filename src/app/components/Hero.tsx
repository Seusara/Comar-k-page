import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/contact';
import { useState, useEffect, useRef } from 'react';

const projects = [
  { name: 'Restaurante San José', type: 'Página web', image: '/logos/proyecto-sanjose.webp' },
  { name: 'Ferretería Solap', type: 'Sistema de pedidos', image: '/logos/proyecto-solap.webp' },
  { name: 'Material Eléctrico Laguna', type: 'Dashboard de inventario', image: '/logos/proyecto-material.webp' },
];

export function Hero() {
  const [activeProject, setActiveProject] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => setActiveProject((p) => (p + 1) % projects.length), 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden pt-20 spotlight" style={{ background: 'var(--color-midnight-canvas)' }}>
      <div className="absolute inset-0 grid-bg" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          <motion.div style={{ opacity: textOpacity }}>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="eyebrow eyebrow-lined max-w-[280px] mb-8"
            >
              Comarca Lagunera
            </motion.p>

            <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.1] tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {['Tecnología', 'que', 'trabaja'].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                  className="inline-block mr-[0.3em]"
                  style={{ color: 'var(--color-ice-highlight)' }}
                >
                  {word}
                </motion.span>
              ))}
              <br />
              {['para', 'tu', 'negocio.'].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                  className="inline-block mr-[0.25em] last:mr-0 text-ice-gradient"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-lg mt-7 mb-3 leading-relaxed max-w-md"
              style={{ color: 'var(--color-moon-mist)' }}
            >
              Páginas web, aplicaciones y sistemas a la medida.
              Sin anticipos. Sin contratos forzosos.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 mt-9"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press glow-cyan group px-7 py-3.5 bg-[var(--color-brand)] rounded-full text-[var(--color-midnight-canvas)] font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2"
              >
                Solicita tu cotización
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <button
                onClick={() => document.getElementById('clientes')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-press glass-pill px-7 py-3.5 rounded-full text-[var(--color-frost-glow)] text-sm font-medium"
              >
                Ver proyectos
              </button>
            </motion.div>
          </motion.div>

          {/* Desktop project showcase */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="relative hidden lg:block"
            style={{ y: imageY, scale: imageScale }}
          >
            <div className="glass-card-highlight rounded-2xl overflow-hidden">
              {projects.map((project, index) => (
                <motion.img
                  key={project.name}
                  src={project.image}
                  alt={project.name}
                  className="w-full h-auto object-cover absolute inset-0"
                  style={{ position: index === 0 ? 'relative' : 'absolute' }}
                  initial={false}
                  animate={{ opacity: activeProject === index ? 1 : 0 }}
                  transition={{ duration: 0.6 }}
                />
              ))}
            </div>
            <motion.div className="mt-5 flex items-center justify-between" key={activeProject} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <div>
                <p className="text-sm font-medium" style={{ color: 'var(--color-frost-glow)' }}>{projects[activeProject].name}</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--color-fog-veil)' }}>{projects[activeProject].type}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono" style={{ color: 'var(--color-gridline-blue)' }}>
                  {String(activeProject + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
                <div className="flex gap-1.5">
                  {projects.map((_, i) => (
                    <button key={i} onClick={() => setActiveProject(i)} className={`w-6 h-[2px] rounded-full transition-all duration-300 ${i === activeProject ? 'bg-[var(--color-brand)]' : 'bg-[var(--color-steel-plate)]'}`} />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Mobile */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="lg:hidden">
            <div className="glass-card-highlight rounded-2xl overflow-hidden">
              <img src={projects[activeProject].image} alt={projects[activeProject].name} className="w-full h-auto" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: 'var(--color-frost-glow)' }}>{projects[activeProject].name}</p>
                <p className="text-xs" style={{ color: 'var(--color-fog-veil)' }}>{projects[activeProject].type}</p>
              </div>
              <div className="flex gap-1.5">
                {projects.map((_, i) => (
                  <button key={i} onClick={() => setActiveProject(i)} className={`w-5 h-[2px] rounded-full transition-all duration-300 ${i === activeProject ? 'bg-[var(--color-brand)]' : 'bg-[var(--color-steel-plate)]'}`} />
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
