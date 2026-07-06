import { motion } from 'motion/react';
import { Globe, Smartphone, Box, Settings } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Páginas web',
    description: 'Diseño moderno y responsivo. Cotización según el alcance de tu proyecto.',
    accent: '#00D4FF',
  },
  {
    icon: Smartphone,
    title: 'Apps móviles',
    description: 'Aplicaciones iOS y Android para tu negocio o equipo.',
    accent: '#00D4FF',
  },
  {
    icon: Box,
    title: 'Sistemas a medida',
    description: 'CRM, inventarios y gestión interna según tu operación.',
    accent: '#00D4FF',
  },
  {
    icon: Settings,
    title: 'Mantenimiento',
    description: 'Actualizaciones, soporte y mejoras continuas, mes a mes.',
    accent: '#00D4FF',
  },
];

export function Services() {
  return (
    <section id="servicios" className="py-24 lg:py-32 bg-[#0A0A0A]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading — alineado a la izquierda, no centrado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[#444] text-sm font-medium uppercase tracking-widest mb-3">Servicios</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            ¿Qué hacemos?
          </h2>
          <p className="text-[#555] mt-4 max-w-md text-base leading-relaxed">
            Soluciones digitales para negocios locales, sin tecnicismos.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-px bg-[#141414] border border-[#141414] rounded-2xl overflow-hidden">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -2 }}
                className="group bg-[#0A0A0A] p-8 hover:bg-[#0D0D0D] transition-colors duration-200 relative cursor-default"
              >
                {/* Acento lateral izquierdo — marca identidad sin hover genérico */}
                <div className="absolute left-0 top-8 bottom-8 w-[2px] bg-[#1A1A1A] group-hover:bg-[#00D4FF] transition-colors duration-300 rounded-full" />

                <div className="pl-4">
                  <motion.div
                    className="w-10 h-10 rounded-lg bg-[#111] border border-[#1A1A1A] flex items-center justify-center mb-5"
                    whileHover={{ rotate: 12, scale: 1.12 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                  >
                    <Icon className="w-5 h-5 text-[#555] group-hover:text-[#00D4FF] transition-colors duration-200" strokeWidth={1.5} />
                  </motion.div>

                  <h3 className="text-lg font-semibold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[#555] text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
