import { motion } from 'motion/react';

const steps = [
  { title: 'Nos contactas', description: 'Platicamos de tu negocio, qué necesitas y cómo lo usarás.' },
  { title: 'Diseñamos y entregamos', description: 'En 7 a 15 días tienes tu prototipo listo. Costo final según el alcance.' },
  { title: 'Tú decides qué sigue', description: 'Puedes tomar el sitio y seguir solo, o contratar soporte mensual.' },
];

export function HowItWorks() {
  return (
    <section className="py-28 lg:py-36" style={{ background: 'var(--color-midnight-canvas)' }}>
      <div className="section-divider mb-20" />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-20"
        >
          <p className="eyebrow eyebrow-lined mx-auto max-w-[200px] mb-5">Proceso</p>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight" style={{ color: 'var(--color-ice-highlight)', fontFamily: "'Space Grotesk', sans-serif" }}>
            Así de simple
          </h2>
        </motion.div>

        {/* Desktop */}
        <div className="hidden lg:grid grid-cols-3 gap-12 relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            style={{ originX: 0 }}
            className="absolute top-7 left-[calc(16.6%+20px)] right-[calc(16.6%+20px)] h-[1px]"
          >
            <div className="w-full h-full" style={{ background: 'linear-gradient(to right, transparent, rgba(186, 215, 247, 0.12), transparent)' }} />
          </motion.div>

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15, ease: [0.23, 1, 0.32, 1] }}
              className="relative"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-7 relative z-10"
                style={{
                  background: 'rgba(186, 214, 247, 0.04)',
                  boxShadow: 'rgba(186, 215, 247, 0.15) 0px 0px 0px 1px inset, 0 0 20px rgba(186, 215, 247, 0.04)',
                }}
              >
                <span className="font-mono text-sm font-medium" style={{ color: 'var(--color-brand)' }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-xl font-medium mb-2" style={{ color: 'var(--color-frost-glow)', fontFamily: "'Space Grotesk', sans-serif" }}>
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-moon-mist)' }}>
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mobile */}
        <div className="lg:hidden space-y-0">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="relative flex gap-5 pb-10 last:pb-0"
            >
              {index < steps.length - 1 && (
                <div className="absolute left-5 top-14 bottom-0 w-[1px]" style={{ background: 'linear-gradient(to bottom, rgba(186, 215, 247, 0.1), transparent)' }} />
              )}
              <div
                className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center relative z-10"
                style={{
                  background: 'rgba(186, 214, 247, 0.04)',
                  boxShadow: 'rgba(186, 215, 247, 0.12) 0px 0px 0px 1px inset',
                }}
              >
                <span className="font-mono text-xs font-medium" style={{ color: 'var(--color-brand)' }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="pt-2">
                <h3 className="text-lg font-medium mb-1" style={{ color: 'var(--color-frost-glow)' }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-moon-mist)' }}>{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-xs mt-16"
          style={{ color: 'var(--color-gridline-blue)' }}
        >
          Mantenimiento opcional · <span style={{ color: 'var(--color-brand)' }}>cotización personalizada</span>
        </motion.p>
      </div>
      <div className="section-divider mt-20" />
    </section>
  );
}
