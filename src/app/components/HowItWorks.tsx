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
    <section className="py-24 lg:py-32 bg-[#0D0D0D] border-y border-[#141414]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#444] text-sm font-medium uppercase tracking-widest mb-3">Proceso</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Así de simple
          </h2>
        </motion.div>

        {/* Desktop — línea horizontal real */}
        <div className="hidden lg:grid grid-cols-3 gap-8 relative">
          {/* Línea conectora animada */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 0 }}
            className="absolute top-6 left-[calc(16.6%+16px)] right-[calc(16.6%+16px)] h-[1px] bg-[#1A1A1A]"
          />

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Número como punto en la línea */}
              <div className="w-12 h-12 rounded-full bg-[#0A0A0A] border border-[#1E1E1E] flex items-center justify-center mb-6 relative z-10">
                <span className="text-[#00D4FF] font-mono text-sm font-semibold">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-[#555] text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mobile — vertical */}
        <div className="lg:hidden space-y-0">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex gap-5 pb-10 last:pb-0"
            >
              {/* Línea vertical animada */}
              {index < steps.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.3, ease: 'easeOut' }}
                  style={{ originY: 0 }}
                  className="absolute left-5 top-12 bottom-0 w-[1px] bg-[#1A1A1A]"
                />
              )}

              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0A0A0A] border border-[#1E1E1E] flex items-center justify-center relative z-10">
                <span className="text-[#00D4FF] font-mono text-xs font-semibold">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="pt-2">
                <h3 className="text-lg font-semibold text-white mb-1">{step.title}</h3>
                <p className="text-[#555] text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-xs text-[#333] mt-14"
        >
          Mantenimiento opcional · <span className="text-[#00D4FF]">cotización personalizada</span>
        </motion.p>
      </div>
    </section>
  );
}
