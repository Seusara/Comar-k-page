import { motion } from 'motion/react';
import { Globe, Smartphone, Box, Settings } from 'lucide-react';

const services = [
  { icon: Globe, title: 'Páginas web', description: 'Diseño moderno y responsivo. Cotización según el alcance de tu proyecto.' },
  { icon: Smartphone, title: 'Apps móviles', description: 'Aplicaciones iOS y Android para tu negocio o equipo.' },
  { icon: Box, title: 'Sistemas a medida', description: 'CRM, inventarios y gestión interna según tu operación.' },
  { icon: Settings, title: 'Mantenimiento', description: 'Actualizaciones, soporte y mejoras continuas, mes a mes.' },
];

export function Services() {
  return (
    <section id="servicios" className="py-28 lg:py-36" style={{ background: 'var(--color-midnight-canvas)' }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-20"
        >
          <p className="eyebrow eyebrow-lined mx-auto max-w-[220px] mb-5">Servicios</p>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight" style={{ color: 'var(--color-ice-highlight)', fontFamily: "'Space Grotesk', sans-serif" }}>
            ¿Qué hacemos?
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-base leading-relaxed" style={{ color: 'var(--color-moon-mist)' }}>
            Soluciones digitales para negocios locales, sin tecnicismos.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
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
                {/* Icon tile — circular frosted */}
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-6"
                  style={{
                    background: 'rgba(186, 214, 247, 0.06)',
                    boxShadow: 'rgba(186, 215, 247, 0.12) 0px 0px 0px 1px inset',
                  }}
                >
                  <Icon className="w-5 h-5 transition-colors duration-300" style={{ color: 'var(--color-fog-veil)' }} strokeWidth={1.5} />
                </div>

                <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--color-frost-glow)', fontFamily: "'Space Grotesk', sans-serif" }}>
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-moon-mist)' }}>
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
