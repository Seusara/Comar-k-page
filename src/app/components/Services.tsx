import { motion } from 'motion/react';
import { Globe, Smartphone, Box, Settings } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Páginas web',
    description: 'Diseño moderno y responsivo. Cotización según el alcance de tu proyecto.',
  },
  {
    icon: Smartphone,
    title: 'Apps móviles',
    description: 'Aplicaciones iOS y Android para tu negocio o equipo.',
  },
  {
    icon: Box,
    title: 'Sistemas a medida',
    description: 'CRM, inventarios y gestión interna según tu operación.',
  },
  {
    icon: Settings,
    title: 'Mantenimiento',
    description: 'Actualizaciones, soporte y mejoras continuas, mes a mes.',
  },
];

export function Services() {
  return (
    <section id="servicios" className="py-24 lg:py-32 bg-[#060608]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16"
        >
          <p className="eyebrow-label text-[#4A5568] text-xs font-medium tracking-[0.15em] uppercase mb-4 max-w-[280px]">
            Servicios
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            ¿Qué hacemos?
          </h2>
          <p className="text-[#6B7280] mt-4 max-w-md text-base leading-relaxed">
            Soluciones digitales para negocios locales, sin tecnicismos.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
                className="glass-card rounded-2xl p-8 group cursor-default"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: 'rgba(0, 212, 255, 0.06)',
                    boxShadow: 'inset 0 0 0 1px rgba(0, 212, 255, 0.1)',
                  }}
                >
                  <Icon className="w-5 h-5 text-[#4A5568] group-hover:text-[#00D4FF] transition-colors duration-300" strokeWidth={1.5} />
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
