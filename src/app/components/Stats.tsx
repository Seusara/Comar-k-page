import { motion } from 'motion/react';

const stats = [
  { value: '15+', label: 'Sitios entregados' },
  { value: '$0', label: 'Anticipo requerido' },
  { value: '7–15', label: 'Días de entrega' },
  { value: '100%', label: 'Responsivos' },
];

export function Stats() {
  return (
    <section className="py-16" style={{ background: 'var(--color-midnight-canvas)' }}>
      <div className="section-divider mb-16" />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="text-center px-6 py-4 lg:py-0"
              style={{
                borderRight: index < 3 ? '1px solid rgba(186, 215, 247, 0.06)' : 'none',
              }}
            >
              <p className="text-4xl lg:text-5xl font-medium text-ice-gradient tracking-tight mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {stat.value}
              </p>
              <p className="text-sm" style={{ color: 'var(--color-fog-veil)' }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="section-divider mt-16" />
    </section>
  );
}
