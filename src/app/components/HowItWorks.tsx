import { motion } from 'motion/react';

const steps = [
  {
    title: 'Nos contactas',
    description: 'Platicamos de tu negocio, qué necesitas y cómo lo usarás.',
  },
  {
    title: 'Diseñamos y entregamos',
    description: 'En 7 a 15 días tienes tu prototipo listo. Costo final según el alcance.',
  },
  {
    title: 'Tú decides qué sigue',
    description: 'Puedes tomar el sitio y seguir solo, o contratar soporte mensual.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 lg:py-32 bg-[#080A0C] border-y border-frost">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <p className="eyebrow-label text-[#4A5568] text-xs font-medium tracking-[0.15em] uppercase mb-4 mx-auto max-w-[220px]">
            Proceso
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Así de simple
          </h2>
        </motion.div>

        {/* Desktop */}
        <div className="hidden lg:grid grid-cols-3 gap-8 relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            style={{ originX: 0 }}
            className="absolute top-7 left-[calc(16.6%+16px)] right-[calc(16.6%+16px)] h-[1px]"
          >
            <div className="w-full h-full bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.15)] to-transparent" />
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
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6 relative z-10"
                style={{
                  background: 'rgba(0, 212, 255, 0.04)',
                  boxShadow: 'inset 0 0 0 1px rgba(0, 212, 255, 0.12), 0 0 16px rgba(0, 212, 255, 0.06)',
                }}
              >
                <span className="text-[#00D4FF] font-mono text-sm font-semibold">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">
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
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.3, ease: 'easeOut' }}
                  style={{ originY: 0 }}
                  className="absolute left-5 top-14 bottom-0 w-[1px] bg-gradient-to-b from-[rgba(0,212,255,0.12)] to-transparent"
                />
              )}

              <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center relative z-10"
                style={{
                  background: 'rgba(0, 212, 255, 0.04)',
                  boxShadow: 'inset 0 0 0 1px rgba(0, 212, 255, 0.12)',
                }}
              >
                <span className="text-[#00D4FF] font-mono text-xs font-semibold">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="pt-2">
                <h3 className="text-lg font-semibold text-white mb-1">{step.title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-xs text-[#374151] mt-14"
        >
          Mantenimiento opcional · <span className="text-[#00D4FF]">cotización personalizada</span>
        </motion.p>
      </div>
    </section>
  );
}
