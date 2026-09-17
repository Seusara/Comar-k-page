import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/contact';
import { useState, useEffect, useRef } from 'react';

const projects = [
  {
    name: 'Restaurante San José',
    type: 'Página web',
    image: '/logos/proyecto-sanjose.webp',
  },
  {
    name: 'Ferretería Solap',
    type: 'Sistema de pedidos',
    image: '/logos/proyecto-solap.webp',
  },
  {
    name: 'Material Eléctrico Laguna',
    type: 'Dashboard de inventario',
    image: '/logos/proyecto-material.webp',
  },
];

export function Hero() {
  const [activeProject, setActiveProject] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProject((prev) => (prev + 1) % projects.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#060608] pt-20 spotlight-halo"
    >
      {/* Grid background with cyan tint */}
      <div className="absolute inset-0 grid-bg" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Left — Copy */}
          <motion.div style={{ opacity: textOpacity }}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="eyebrow-label text-[#4A5568] text-xs font-medium tracking-[0.15em] uppercase">
                Comarca Lagunera
              </span>
            </motion.div>

            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-[4.25rem] font-bold text-white leading-[1.08] tracking-tight">
              {['Tecnología', 'que', 'trabaja'].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.6, delay: 0.08 + i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                  className="inline-block mr-[0.3em]"
                >
                  {word}
                </motion.span>
              ))}
              <br />
              <span className="text-gradient-cyan">
                {['para', 'tu', 'negocio.'].map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6, delay: 0.38 + i * 0.1, ease: [0.23, 1, 0.32, 1] }}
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
              transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="text-lg text-[#6B7280] mt-6 mb-3 leading-relaxed max-w-md"
            >
              Páginas web, aplicaciones y sistemas a la medida.
              Sin anticipos. Sin contratos forzosos.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col sm:flex-row gap-3 mt-8"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press group px-7 py-3.5 bg-[#00D4FF] rounded-full text-[#060608] font-semibold text-sm hover:shadow-[0_0_24px_rgba(0,212,255,0.3)] transition-all duration-200 flex items-center justify-center gap-2"
              >
                Solicita tu cotización
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <button
                onClick={() => scrollToSection('clientes')}
                className="btn-press px-7 py-3.5 border border-frost rounded-full text-[#9CA3AF] text-sm font-medium hover:border-frost-strong hover:text-white transition-all duration-200"
              >
                Ver proyectos
              </button>
            </motion.div>
          </motion.div>

          {/* Right — Real project showcase */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            className="relative hidden lg:block"
            style={{ y: imageY, scale: imageScale }}
          >
            <div className="relative">
              {/* Project image — glass frame */}
              <div className="rounded-2xl overflow-hidden glass-card">
                {projects.map((project, index) => (
                  <motion.img
                    key={project.name}
                    src={project.image}
                    alt={project.name}
                    className="w-full h-auto object-cover absolute inset-0"
                    style={{ position: index === 0 ? 'relative' : 'absolute' }}
                    initial={false}
                    animate={{
                      opacity: activeProject === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.6 }}
                  />
                ))}
              </div>

              {/* Project info bar */}
              <motion.div
                className="mt-5 flex items-center justify-between"
                key={activeProject}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              >
                <div>
                  <p className="text-white text-sm font-medium">
                    {projects[activeProject].name}
                  </p>
                  <p className="text-[#4A5568] text-xs mt-0.5">
                    {projects[activeProject].type}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#374151] text-xs font-mono">
                    {String(activeProject + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                  <div className="flex gap-1.5">
                    {projects.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveProject(i)}
                        className={`w-6 h-[2px] rounded-full transition-all duration-300 ${
                          i === activeProject ? 'bg-[#00D4FF]' : 'bg-[#1F2937]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Mobile project showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:hidden"
          >
            <div className="rounded-2xl overflow-hidden glass-card">
              <img
                src={projects[activeProject].image}
                alt={projects[activeProject].name}
                className="w-full h-auto"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-white text-sm font-medium">{projects[activeProject].name}</p>
                <p className="text-[#4A5568] text-xs">{projects[activeProject].type}</p>
              </div>
              <div className="flex gap-1.5">
                {projects.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveProject(i)}
                    className={`w-5 h-[2px] rounded-full transition-all duration-300 ${
                      i === activeProject ? 'bg-[#00D4FF]' : 'bg-[#1F2937]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
